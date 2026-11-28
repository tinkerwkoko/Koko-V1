import { Resend } from 'resend';

// Standard RFC 5322 compliant email regex
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const MAX_BODY_BYTES = 64 * 1024; // 64 KB cap
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissionLog = new Map<string, number[]>();

interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

/**
 * Escapes untrusted user input to prevent HTML injection in email clients.
 */
function escapeHtml(str: string): string {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Strips CR/LF characters from header-bound strings (name, email, subject).
 */
function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

/**
 * Simple sliding-window in-memory rate limit per client IP.
 */
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipSubmissionLog.get(ip) || []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissionLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipSubmissionLog.set(ip, recent);

  // Prevent unbounded map growth in long-lived server processes
  if (ipSubmissionLog.size > 500) {
    for (const [key, timestamps] of ipSubmissionLog.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        ipSubmissionLog.delete(key);
      }
    }
  }
  return false;
}

function getClientIp(req: any): string {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || req.ip || 'unknown';
}

/**
 * Determines an allowed CORS origin (same-site production domains, current host, or local dev).
 */
function resolveAllowedOrigin(req: any): string | null {
  const origin = req.headers?.origin;
  if (!origin || typeof origin !== 'string') return null;

  const allowedOrigins = new Set([
    'https://kosiso.site',
    'https://www.kosiso.site'
  ]);

  if (allowedOrigins.has(origin)) {
    return origin;
  }

  try {
    const parsed = new URL(origin);
    const reqHost = (req.headers?.['x-forwarded-host'] || req.headers?.host || '').toString().toLowerCase();
    if (reqHost && parsed.host.toLowerCase() === reqHost) {
      return origin;
    }
    if (
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname.endsWith('.vercel.app') ||
      parsed.hostname.endsWith('.run.app')
    ) {
      return origin;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Safely extracts and size-bounds a JSON body across Vercel Serverless and Express runtimes.
 */
async function parseRequestBody(req: any): Promise<any> {
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body)) {
      if (req.body.byteLength > MAX_BODY_BYTES) return { __tooLarge: true };
      try {
        return JSON.parse(req.body.toString('utf8'));
      } catch {
        return null;
      }
    }
    if (typeof req.body === 'object') {
      return req.body;
    }
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) return { __tooLarge: true };
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
  }

  return new Promise((resolve) => {
    let raw = '';
    let bytes = 0;
    let aborted = false;

    req.on('data', (chunk: Buffer | string) => {
      if (aborted) return;
      bytes += Buffer.isBuffer(chunk) ? chunk.byteLength : Buffer.byteLength(chunk, 'utf8');
      if (bytes > MAX_BODY_BYTES) {
        aborted = true;
        resolve({ __tooLarge: true });
        return;
      }
      raw += chunk.toString();
    });

    req.on('end', () => {
      if (aborted) return;
      if (!raw.trim()) {
        resolve(null);
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve(null);
      }
    });

    req.on('error', () => {
      if (!aborted) resolve(null);
    });
  });
}

/**
 * Formats the sender address with display name if needed.
 */
function formatFromAddress(fromEnv?: string): string {
  const fallback = 'contact@kosiso.site';
  const cleaned = stripHeaderNewlines(fromEnv || fallback);
  if (cleaned.includes('<') && cleaned.includes('>')) {
    return cleaned;
  }
  return `Kosiso's Archive <${cleaned}>`;
}

/**
 * Checks whether a formatted sender string uses Resend's sandbox/testing domain.
 */
function isResendTestingDomain(fromAddress: string): boolean {
  return /@resend\.dev\b/i.test(fromAddress);
}

/**
 * Checks whether a Resend error indicates domain verification or testing-only restrictions.
 */
function isDomainVerificationError(err: any): boolean {
  if (!err) return false;
  const msg = String(err.message || '').toLowerCase();
  return (
    msg.includes('not verified') ||
    msg.includes('verify a domain') ||
    msg.includes('verify your domain') ||
    msg.includes('testing emails') ||
    err.statusCode === 403
  );
}

function isRateLimitError(err: any): boolean {
  if (!err) return false;
  const msg = String(err.message || '').toLowerCase();
  return (
    err.statusCode === 429 ||
    err.name === 'rate_limit_exceeded' ||
    msg.includes('rate limit') ||
    msg.includes('too many requests')
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generates the archival stationery notification email sent to Kosiso's inbox.
 */
function buildEnquiryNotificationHtml(payload: ContactEmailPayload): string {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject || 'Portfolio Inquiry');
  const safeMessage = escapeHtml(payload.message).replace(/\r\n|\n|\r/g, '<br />');
  const safeDate = escapeHtml(payload.submittedAt);

  const replyMailto = `mailto:${encodeURIComponent(payload.email)}?subject=${encodeURIComponent(
    `Re: ${payload.subject || 'Portfolio Inquiry'}`
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Dispatch from ${safeName}</title>
</head>
<body style="margin:0;padding:0;background-color:#EFE1C6;font-family:Georgia,'Times New Roman',serif;color:#362015;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#EFE1C6;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#F7EFE0;border:1px solid #CBB692;border-radius:10px;overflow:hidden;text-align:left;">
          <tr>
            <td style="padding:24px 30px;border-bottom:1px solid #D7C3A1;background-color:#F2E4CA;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="font-size:15px;font-weight:700;letter-spacing:0.6px;color:#362015;">Kosiso&rsquo;s Archive</span>
                  </td>
                  <td align="right">
                    <span style="display:inline-block;font-size:10px;font-family:'Courier New',Courier,monospace;letter-spacing:1.2px;color:#762F32;text-transform:uppercase;border:1px solid #C8A59E;padding:4px 8px;border-radius:4px;background-color:#FBF5EA;">NEW DISPATCH</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 30px 14px 30px;">
              <h1 style="margin:0 0 8px 0;font-size:22px;font-weight:700;color:#362015;line-height:1.3;">
                You&rsquo;ve received a new message
              </h1>
              <p style="margin:0;font-size:14px;color:#6C4D35;line-height:1.55;">
                Submitted via the correspondence desk on <a href="https://kosiso.site" style="color:#762F32;text-decoration:underline;">kosiso.site</a>.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 30px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#F2E6CF;border:1px solid #D7C3A1;border-radius:6px;padding:16px 18px;">
                <tr>
                  <td style="padding-bottom:10px;">
                    <span style="font-size:10px;font-family:'Courier New',Courier,monospace;color:#6C4D35;text-transform:uppercase;letter-spacing:0.8px;display:block;margin-bottom:2px;">Sender</span>
                    <span style="font-size:14px;font-weight:700;color:#362015;">${safeName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:10px;">
                    <span style="font-size:10px;font-family:'Courier New',Courier,monospace;color:#6C4D35;text-transform:uppercase;letter-spacing:0.8px;display:block;margin-bottom:2px;">Email Address</span>
                    <a href="${replyMailto}" style="font-size:14px;color:#762F32;text-decoration:underline;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:10px;">
                    <span style="font-size:10px;font-family:'Courier New',Courier,monospace;color:#6C4D35;text-transform:uppercase;letter-spacing:0.8px;display:block;margin-bottom:2px;">Subject</span>
                    <span style="font-size:14px;color:#362015;">${safeSubject}</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span style="font-size:10px;font-family:'Courier New',Courier,monospace;color:#6C4D35;text-transform:uppercase;letter-spacing:0.8px;display:block;margin-bottom:2px;">Received</span>
                    <span style="font-size:12px;color:#6C4D35;">${safeDate}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 30px 22px 30px;">
              <span style="font-size:10px;font-family:'Courier New',Courier,monospace;color:#6C4D35;text-transform:uppercase;letter-spacing:1px;display:block;margin-bottom:8px;">Message</span>
              <div style="background-color:#FBF5EA;border:1px solid #D7C3A1;border-left:3px solid #762F32;border-radius:4px;padding:16px 18px;font-size:14.5px;line-height:1.68;color:#362015;word-break:break-word;">
                ${safeMessage}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:4px 30px 28px 30px;">
              <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="border-radius:6px;background-color:#762F32;">
                    <a href="${replyMailto}" target="_blank" style="display:inline-block;padding:11px 22px;font-size:13px;font-weight:600;color:#F7EFE0;text-decoration:none;border-radius:6px;">
                      Reply to ${safeName} &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 30px;border-top:1px solid #D7C3A1;background-color:#F2E4CA;text-align:center;">
              <p style="margin:0;font-size:11px;color:#6C4D35;font-family:'Courier New',Courier,monospace;">
                Kosiso&rsquo;s Archive &bull; <a href="https://kosiso.site" style="color:#762F32;text-decoration:none;">kosiso.site</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildEnquiryNotificationText(payload: ContactEmailPayload): string {
  return `NEW DISPATCH — KOSISO'S ARCHIVE
==================================================

From: ${payload.name} (${payload.email})
Subject: ${payload.subject || 'Portfolio Inquiry'}
Received: ${payload.submittedAt}
Source: https://kosiso.site

MESSAGE:
--------------------------------------------------
${payload.message}
--------------------------------------------------

Reply directly to ${payload.name}:
${payload.email}
`;
}

/**
 * Generates the acknowledgement confirmation email sent to the sender.
 */
function buildAcknowledgementHtml(payload: ContactEmailPayload): string {
  const safeName = escapeHtml(payload.name);
  const safeSubject = escapeHtml(payload.subject || 'Portfolio Inquiry');
  const safeMessage = escapeHtml(payload.message).replace(/\r\n|\n|\r/g, '<br />');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Message Received — Kosiso Amamchukwu</title>
</head>
<body style="margin:0;padding:0;background-color:#EFE1C6;font-family:Georgia,'Times New Roman',serif;color:#362015;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#EFE1C6;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:580px;background-color:#F7EFE0;border:1px solid #CBB692;border-radius:10px;overflow:hidden;text-align:left;">
          <tr>
            <td style="padding:24px 30px;border-bottom:1px solid #D7C3A1;background-color:#F2E4CA;">
              <span style="font-size:15px;font-weight:700;letter-spacing:0.6px;color:#362015;">Kosiso&rsquo;s Archive</span>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 30px 14px 30px;">
              <h1 style="margin:0 0 14px 0;font-size:20px;font-weight:700;color:#362015;line-height:1.3;">
                Thank you for reaching out, ${safeName}.
              </h1>
              <p style="margin:0 0 14px 0;font-size:14.5px;line-height:1.65;color:#4B3021;">
                I have received your message sent through <a href="https://kosiso.site" style="color:#762F32;text-decoration:underline;">kosiso.site</a> and will review it carefully before getting back to you.
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#6C4D35;">
                A copy of your note is included below for your records:
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 30px 24px 30px;">
              <div style="background-color:#FBF5EA;border:1px solid #D7C3A1;border-left:3px solid #762F32;border-radius:4px;padding:16px 18px;font-size:13.5px;line-height:1.65;color:#362015;word-break:break-word;">
                <div style="font-size:11px;font-family:'Courier New',Courier,monospace;color:#6C4D35;margin-bottom:8px;text-transform:uppercase;">
                  Subject: ${safeSubject}
                </div>
                ${safeMessage}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:0 30px 28px 30px;">
              <p style="margin:0;font-size:14px;line-height:1.65;color:#4B3021;">
                Warm regards,<br>
                <strong style="color:#362015;">Kosiso Amamchukwu</strong><br>
                <span style="font-size:12.5px;color:#6C4D35;">Technical Product Manager &amp; Business Analyst</span><br>
                <a href="https://kosiso.site" style="font-size:12.5px;color:#762F32;text-decoration:underline;">kosiso.site</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:14px 30px;border-top:1px solid #D7C3A1;background-color:#F2E4CA;text-align:center;">
              <p style="margin:0;font-size:11px;color:#6C4D35;font-family:'Courier New',Courier,monospace;">
                You may reply directly to this email if you would like to add anything further.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildAcknowledgementText(payload: ContactEmailPayload): string {
  return `Hello ${payload.name},

Thank you for reaching out through kosiso.site.

I have received your message and will review it carefully before getting back to you. A copy of your note is included below for your records:

Subject: ${payload.subject || 'Portfolio Inquiry'}
--------------------------------------------------
${payload.message}
--------------------------------------------------

Warm regards,
Kosiso Amamchukwu
Technical Product Manager & Business Analyst
https://kosiso.site
`;
}

/**
 * Main Contact Form API Handler
 * Self-contained for both Vercel Serverless Functions (Node ESM) and Express.
 */
export default async function handler(req: any, res: any) {
  const allowedOrigin = resolveAllowedOrigin(req);
  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      error: 'Method Not Allowed. Only POST requests are supported.'
    });
  }

  try {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        success: false,
        error: 'Too many messages sent recently. Please wait a few minutes or email kosiamamchukwu@gmail.com directly.'
      });
    }

    const body = await parseRequestBody(req);

    if (body?.__tooLarge) {
      return res.status(413).json({
        success: false,
        error: 'Your message payload is too large. Please keep your message under 5,000 characters.'
      });
    }

    if (!body || typeof body !== 'object') {
      return res.status(400).json({
        success: false,
        error: 'Invalid request body. Expected JSON payload.'
      });
    }

    const { name, email, subject, message, website, _hp, _gotcha } = body;

    // Anti-spam honeypot check
    if (website || _hp || _gotcha) {
      return res.status(200).json({
        success: true,
        acknowledgementSent: true,
        message: 'Thank you! Your message has been received.'
      });
    }

    // Input validation and sanitization
    const trimmedName = typeof name === 'string' ? stripHeaderNewlines(name) : '';
    const trimmedEmail = typeof email === 'string' ? stripHeaderNewlines(email) : '';
    const trimmedSubject = typeof subject === 'string' ? stripHeaderNewlines(subject) : '';
    const trimmedMessage = typeof message === 'string' ? message.trim() : '';

    if (!trimmedName) {
      return res.status(400).json({
        success: false,
        error: 'Please provide your name.'
      });
    }

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      return res.status(400).json({
        success: false,
        error: 'Name must be between 2 and 100 characters.'
      });
    }

    if (!trimmedEmail) {
      return res.status(400).json({
        success: false,
        error: 'Please provide your email address.'
      });
    }

    if (trimmedEmail.length > 100 || !EMAIL_REGEX.test(trimmedEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address.'
      });
    }

    if (trimmedSubject.length > 200) {
      return res.status(400).json({
        success: false,
        error: 'Subject must be 200 characters or fewer.'
      });
    }

    if (!trimmedMessage) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a message.'
      });
    }

    if (trimmedMessage.length < 10) {
      return res.status(400).json({
        success: false,
        error: 'Message must be at least 10 characters long.'
      });
    }

    if (trimmedMessage.length > 5000) {
      return res.status(400).json({
        success: false,
        error: 'Message must be 5000 characters or fewer.'
      });
    }

    // Verify Resend configuration
    const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
    if (!resendApiKey || resendApiKey === 're_your_api_key_here') {
      console.error('[Contact API] Missing or placeholder RESEND_API_KEY environment variable.');
      return res.status(503).json({
        success: false,
        error:
          'The email dispatch service is temporarily unavailable. Please email kosiamamchukwu@gmail.com directly.'
      });
    }

    const contactEmail = stripHeaderNewlines(process.env.CONTACT_EMAIL || 'kosiamamchukwu@gmail.com');
    const configuredFromAddress = formatFromAddress(process.env.RESEND_FROM_EMAIL);

    const emailPayload: ContactEmailPayload = {
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'Portfolio Inquiry',
      message: trimmedMessage,
      submittedAt: new Date().toUTCString()
    };

    const resend = new Resend(resendApiKey);
    const notificationSubject = `Portfolio enquiry from ${trimmedName}${trimmedSubject ? `: ${trimmedSubject}` : ''}`;

    // 1. Dispatch primary notification email to Kosiso
    let sendResult: any = null;
    let fallbackUsed = false;

    try {
      sendResult = await resend.emails.send({
        from: configuredFromAddress,
        to: [contactEmail],
        replyTo: trimmedEmail,
        subject: notificationSubject,
        html: buildEnquiryNotificationHtml(emailPayload),
        text: buildEnquiryNotificationText(emailPayload)
      });
    } catch (sendErr: any) {
      console.warn('[Contact API] Primary notification threw exception:', sendErr?.message || sendErr);
      sendResult = { error: sendErr };
    }

    // Fall back to Resend's testing sender only if custom domain is unverified
    if (isDomainVerificationError(sendResult?.error) && !isResendTestingDomain(configuredFromAddress)) {
      console.warn(
        `[Contact API] Sender domain in "${configuredFromAddress}" is not verified in Resend. Falling back to onboarding@resend.dev for owner notification.`
      );
      try {
        sendResult = await resend.emails.send({
          from: "Kosiso's Archive <onboarding@resend.dev>",
          to: [contactEmail],
          replyTo: trimmedEmail,
          subject: notificationSubject,
          html: buildEnquiryNotificationHtml(emailPayload),
          text: buildEnquiryNotificationText(emailPayload)
        });
        if (!sendResult?.error) {
          fallbackUsed = true;
        }
      } catch (fallbackErr: any) {
        console.error('[Contact API] Fallback notification failed:', fallbackErr?.message || fallbackErr);
        sendResult = { error: fallbackErr };
      }
    }

    if (sendResult?.error) {
      console.error('[Contact API] Primary dispatch failed:', sendResult.error);
      return res.status(502).json({
        success: false,
        error:
          'Unable to deliver your message right now. Please try again shortly or email kosiamamchukwu@gmail.com directly.'
      });
    }

    // 2. Dispatch confirmation receipt to the sender
    // Note: Resend's sandbox domain (onboarding@resend.dev) can only deliver to the Resend account owner.
    // Sending to external visitor addresses requires a verified custom domain (e.g. contact@kosiso.site).
    let acknowledgementSent = false;
    const canSendVisitorReceipt =
      !fallbackUsed &&
      (!isResendTestingDomain(configuredFromAddress) ||
        trimmedEmail.toLowerCase() === contactEmail.toLowerCase());

    if (canSendVisitorReceipt) {
      const ackOptions = {
        from: configuredFromAddress,
        to: [trimmedEmail],
        replyTo: contactEmail,
        subject: `Message received — Kosiso Amamchukwu`,
        html: buildAcknowledgementHtml(emailPayload),
        text: buildAcknowledgementText(emailPayload)
      };

      // Space out the second Resend call slightly to stay cleanly within Resend's 2 req/s default burst limit
      await delay(600);

      let ackResult: any = null;
      try {
        ackResult = await resend.emails.send(ackOptions);
      } catch (ackErr: any) {
        ackResult = { error: ackErr };
      }

      // Retry once if Resend returned a 429 rate-limit response
      if (isRateLimitError(ackResult?.error)) {
        await delay(900);
        try {
          ackResult = await resend.emails.send(ackOptions);
        } catch (retryErr: any) {
          ackResult = { error: retryErr };
        }
      }

      if (ackResult?.error) {
        console.warn('[Contact API] Visitor acknowledgement email failed:', ackResult.error);
      } else if (ackResult?.data?.id) {
        acknowledgementSent = true;
      }
    } else {
      console.warn(
        '[Contact API] Skipped visitor acknowledgement because sender domain is not verified in Resend (using testing domain).'
      );
    }

    return res.status(200).json({
      success: true,
      acknowledgementSent,
      message: 'Thank you! Your message has been sent successfully.',
      id: sendResult?.data?.id
    });
  } catch (err: any) {
    console.error('[Contact API] Unhandled server error:', err);
    return res.status(500).json({
      success: false,
      error: 'An unexpected error occurred while sending your message. Please try again or email kosiamamchukwu@gmail.com directly.'
    });
  }
}
