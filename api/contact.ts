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

export const BOTANICAL_PLATE = {
  localAssetPath: 'public/assets/aistudio/906982812445691153_57edc4fa.jfif',
  publicAssetPath: '/assets/aistudio/906982812445691153_57edc4fa.jfif',
  imageUrl:
    (process.env.EMAIL_BOTANICAL_IMAGE_URL || '').trim() ||
    'https://kosiso.site/assets/aistudio/906982812445691153_57edc4fa.jfif'
};

const EMAIL_GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Sacramento&family=Special+Elite&family=Young+Serif&display=swap';

/**
 * Attempts to find any verified sending domain on the active Resend account
 * when the configured sender domain is unverified.
 */
async function findVerifiedResendDomain(resend: Resend): Promise<string | null> {
  try {
    const result: any = await resend.domains.list();
    const domains = result?.data?.data || result?.data || [];
    if (Array.isArray(domains)) {
      const verified = domains.find((d: any) => {
        if (typeof d?.name !== 'string' || !d.name.trim()) return false;
        const isVerified = String(d?.status || '').toLowerCase() === 'verified';
        const sendingDisabled =
          d?.capabilities?.sending &&
          String(d.capabilities.sending).toLowerCase() === 'disabled';
        return isVerified && !sendingDisabled;
      });
      if (verified?.name) {
        return verified.name.trim();
      }
    }
  } catch {
    // Sending-only API keys do not have domains:read permission; fall back silently
  }
  return null;
}

/**
 * Escapes untrusted user input to prevent HTML injection in email clients.
 */
export function escapeHtml(str: string): string {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Formats a user-submitted plain-text message into email-safe HTML paragraphs,
 * escaping all untrusted content while preserving paragraph breaks and line breaks.
 */
export function formatMessageHtml(message: string): string {
  const normalized = String(message || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim();

  if (!normalized) {
    return `<p style="margin:0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:14px;line-height:1.85;color:#6C4D35;font-style:italic;">(No message provided)</p>`;
  }

  const paragraphs = normalized.split(/\n{2,}/);
  return paragraphs
    .map((paragraph, index) => {
      const marginBottom = index < paragraphs.length - 1 ? '14px' : '0';
      const escapedWithBreaks = escapeHtml(paragraph).replace(/\n/g, '<br />');
      return `<p style="margin:0 0 ${marginBottom} 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:14px;line-height:1.85;color:#362015;word-break:break-word;">${escapedWithBreaks}</p>`;
    })
    .join('\n');
}

/**
 * Formats a readable UTC timestamp for correspondence metadata.
 */
function formatSubmissionTimestamp(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
    timeZoneName: 'short'
  }).format(date);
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
 * Strips accidental wrapping ASCII or typographic quotes copied into env vars.
 */
function stripWrappingQuotes(value: string): string {
  const trimmed = value.trim();
  if (trimmed.length >= 2) {
    const first = trimmed[0];
    const last = trimmed[trimmed.length - 1];
    const quotePairs: Array<[string, string]> = [
      ['"', '"'],
      ["'", "'"],
      ['\u201c', '\u201d'],
      ['\u2018', '\u2019']
    ];
    if (quotePairs.some(([open, close]) => first === open && last === close)) {
      return trimmed.slice(1, -1).trim();
    }
  }
  return trimmed;
}

/**
 * Sanitizes and validates an email address sourced from environment variables.
 */
function sanitizeEnvEmail(rawValue: string | undefined, fallback: string): string {
  const cleaned = stripHeaderNewlines(stripWrappingQuotes(rawValue || ''));
  if (cleaned && EMAIL_REGEX.test(cleaned)) {
    return cleaned;
  }
  return fallback;
}

/**
 * Sanitizes an RFC 5322 display name so Resend's strict `from` validator never rejects it.
 */
function sanitizeDisplayName(rawName: string, fallback: string = 'Kosiso Amamchukwu'): string {
  const cleaned = rawName
    .replace(/["'<>:;\\,\r\n\u2018\u2019\u201c\u201d]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || fallback;
}

/**
 * Formats and validates the Resend sender address with a clean display name.
 */
export function formatFromAddress(fromEnv?: string): string {
  const fallbackDisplay = 'Kosiso Amamchukwu';
  const fallbackEmail = 'contact@kosiso.site';
  const cleaned = stripHeaderNewlines(stripWrappingQuotes(fromEnv || ''));

  if (!cleaned) {
    return `${fallbackDisplay} <${fallbackEmail}>`;
  }

  const bracketMatch = cleaned.match(/^(.*?)<\s*([^<>\s]+)\s*>$/);
  if (bracketMatch) {
    const rawDisplay = stripWrappingQuotes(bracketMatch[1].trim());
    const emailPart = stripWrappingQuotes(bracketMatch[2].trim());
    if (EMAIL_REGEX.test(emailPart)) {
      const safeDisplay = sanitizeDisplayName(rawDisplay, fallbackDisplay);
      return `${safeDisplay} <${emailPart}>`;
    }
    return `${fallbackDisplay} <${fallbackEmail}>`;
  }

  if (EMAIL_REGEX.test(cleaned)) {
    return `${fallbackDisplay} <${cleaned}>`;
  }

  return `${fallbackDisplay} <${fallbackEmail}>`;
}

/**
 * Checks whether a formatted sender string uses Resend's sandbox/testing domain.
 */
function isResendTestingDomain(fromAddress: string): boolean {
  return /@resend\.dev\b/i.test(fromAddress);
}

/**
 * Checks whether a Resend error indicates domain verification, invalid custom sender,
 * or sandbox testing-only restrictions where falling back to a verified/testing sender applies.
 */
function shouldFallbackToTestingSender(err: any): boolean {
  if (!err) return false;
  const msg = String(err.message || '').toLowerCase();
  const name = String(err.name || '').toLowerCase();
  return (
    err.statusCode === 403 ||
    msg.includes('not verified') ||
    msg.includes('verify a domain') ||
    msg.includes('verify your domain') ||
    msg.includes('testing emails') ||
    (name === 'validation_error' &&
      (msg.includes('from') ||
        msg.includes('domain') ||
        msg.includes('sender') ||
        msg.includes('verified')))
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
 * Generates the incoming notification email sent to Kosiso's configured CONTACT_EMAIL.
 */
export function buildEnquiryNotificationHtml(payload: ContactEmailPayload): string {
  const rawName = (payload.name || '').trim();
  const rawEmail = (payload.email || '').trim();
  const rawSubject = (payload.subject || '').trim();

  const displayName = rawName || 'Not provided';
  const replyRecipient = rawName || 'Sender';
  const displaySubject = rawSubject || 'General Enquiry';
  const replySubject = rawSubject ? `Re: ${rawSubject}` : 'Re: Your portfolio enquiry';

  const safeName = escapeHtml(displayName);
  const safeReplyRecipient = escapeHtml(replyRecipient);
  const safeEmail = escapeHtml(rawEmail || 'Not provided');
  const safeSubject = escapeHtml(displaySubject);
  const safeDate = escapeHtml(payload.submittedAt || formatSubmissionTimestamp());
  const formattedMessageHtml = formatMessageHtml(payload.message);

  const emailHref = rawEmail ? escapeHtml(`mailto:${encodeURIComponent(rawEmail)}`) : '';
  const replyMailto = rawEmail
    ? escapeHtml(
        `mailto:${encodeURIComponent(rawEmail)}?subject=${encodeURIComponent(replySubject)}`
      )
    : '#';

  const preheaderText = escapeHtml(
    `New dispatch from ${displayName}${rawSubject ? ` — ${rawSubject}` : ''}.`
  );

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>New correspondence from ${safeName} | Kosiso&#39;s Archive</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link href="${EMAIL_GOOGLE_FONTS_URL}" rel="stylesheet" />
  <style type="text/css">
    @import url('${EMAIL_GOOGLE_FONTS_URL}');
  </style>
</head>
<body style="margin:0;padding:0;background-color:#E8DAC2;color:#4B3021;font-family:'Special Elite','Courier New',Courier,monospace;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#E8DAC2;">
    ${preheaderText}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#E8DAC2" style="background-color:#E8DAC2;width:100%;margin:0;padding:0;">
    <tr>
      <td align="center" style="padding:36px 14px;">
        <!--[if mso]>
        <table role="presentation" width="580" align="center" border="0" cellspacing="0" cellpadding="0">
          <tr>
            <td>
        <![endif]-->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#EFE1C6" style="max-width:580px;width:100%;margin:0 auto;background-color:#EFE1C6;background-image:linear-gradient(180deg,#E8DAC2 0%,rgba(148,98,54,0.44) 2.2%,rgba(186,142,92,0.20) 5.5%,rgba(239,225,198,0) 11%,rgba(239,225,198,0) 89%,rgba(182,136,86,0.22) 94.5%,rgba(138,88,46,0.48) 97.8%,#E8DAC2 100%),linear-gradient(90deg,#E8DAC2 0%,rgba(148,98,54,0.42) 2.6%,rgba(186,142,92,0.18) 6%,rgba(239,225,198,0) 12%,rgba(239,225,198,0) 88%,rgba(182,136,86,0.20) 94%,rgba(138,88,46,0.46) 97.4%,#E8DAC2 100%),radial-gradient(ellipse 88% 88% at 50% 48%,rgba(246,236,216,0.92) 0%,rgba(239,225,198,0.84) 58%,rgba(188,148,98,0.52) 85%,rgba(124,78,42,0.52) 100%);border:0;border-radius:28px 38px 32px 36px;box-shadow:inset 0 0 64px rgba(114,68,32,0.34),inset 0 0 24px rgba(88,50,22,0.22),0 0 28px rgba(124,78,38,0.16);text-align:left;border-collapse:separate;">
          <tr>
            <td style="padding:40px 42px 20px 42px;">
              <p style="margin:0 0 18px 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:11px;letter-spacing:2.4px;color:#6C4D35;text-transform:uppercase;">
                KOSISO&#39;S ARCHIVE
              </p>
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin:0 0 24px 0;border-collapse:collapse;">
                <tr>
                  <td style="height:1px;background-color:rgba(75,48,33,0.18);background-image:linear-gradient(90deg,rgba(75,48,33,0) 0%,rgba(75,48,33,0.34) 50%,rgba(75,48,33,0) 100%);font-size:1px;line-height:1px;">&nbsp;</td>
                </tr>
              </table>
              <p style="margin:0 0 10px 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:10.5px;letter-spacing:2.2px;color:#762F32;text-transform:uppercase;">
                CORRESPONDENCE &middot; NEW ARRIVAL
              </p>
              <h1 style="margin:0 0 12px 0;font-family:'Young Serif',Georgia,'Times New Roman',serif;font-size:30px;font-weight:400;line-height:1.18;letter-spacing:-0.3px;color:#362015;">
                A new dispatch has arrived.
              </h1>
              <p style="margin:0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:13.5px;line-height:1.75;color:#6C4D35;">
                A message has been submitted through the correspondence page of <a href="https://kosiso.site" target="_blank" style="color:#762F32;text-decoration:underline;">kosiso.site</a>.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:4px 42px 22px 42px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#F5E9D1" style="width:100%;background-color:rgba(246,236,216,0.62);border:0;border-radius:18px;box-shadow:inset 0 0 22px rgba(114,72,36,0.12);border-collapse:separate;">
                <tr>
                  <td style="padding:16px 22px 10px 22px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:10px;letter-spacing:2px;color:#762F32;text-transform:uppercase;">
                    CORRESPONDENCE DETAILS
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 22px;">
                    <span style="display:block;margin-bottom:3px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:9.5px;letter-spacing:1.6px;color:#7C5E44;text-transform:uppercase;">FROM</span>
                    <span style="font-family:'Young Serif',Georgia,'Times New Roman',serif;font-size:16px;font-weight:400;color:#362015;line-height:1.35;">${safeName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 22px;">
                    <span style="display:block;margin-bottom:3px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:9.5px;letter-spacing:1.6px;color:#7C5E44;text-transform:uppercase;">EMAIL</span>
                    ${
                      emailHref
                        ? `<a href="${emailHref}" style="font-family:'Special Elite','Courier New',Courier,monospace;font-size:13.5px;color:#762F32;text-decoration:underline;word-break:break-all;">${safeEmail}</a>`
                        : `<span style="font-family:'Special Elite','Courier New',Courier,monospace;font-size:13.5px;color:#362015;">${safeEmail}</span>`
                    }
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 22px;">
                    <span style="display:block;margin-bottom:3px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:9.5px;letter-spacing:1.6px;color:#7C5E44;text-transform:uppercase;">SUBJECT</span>
                    <span style="font-family:'Special Elite','Courier New',Courier,monospace;font-size:13.5px;color:#362015;line-height:1.5;">${safeSubject}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 22px 16px 22px;">
                    <span style="display:block;margin-bottom:3px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:9.5px;letter-spacing:1.6px;color:#7C5E44;text-transform:uppercase;">RECEIVED</span>
                    <span style="font-family:'Special Elite','Courier New',Courier,monospace;font-size:12px;color:#6C4D35;line-height:1.45;">${safeDate}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:2px 42px 26px 42px;">
              <p style="margin:0 0 10px 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:10px;letter-spacing:2px;color:#762F32;text-transform:uppercase;">
                THE MESSAGE
              </p>
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#F8EEDC" style="width:100%;background-color:rgba(248,238,220,0.72);border:0;border-radius:18px;box-shadow:inset 0 0 22px rgba(114,72,36,0.11);border-collapse:separate;">
                <tr>
                  <td style="padding:22px 24px;">
                    ${formattedMessageHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:4px 42px 30px 42px;text-align:center;">
              <a href="${replyMailto}" style="display:inline-block;padding:13px 28px;background-color:#4B3021;color:#F6ECD8;border:1.5px solid #362015;border-radius:999px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:13.5px;line-height:1.25;letter-spacing:0.4px;text-decoration:none;box-shadow:inset 0 0 0 3px #4B3021,inset 0 0 0 4px rgba(246,236,216,0.42),0 3px 0 rgba(54,32,21,0.22),0 6px 16px -4px rgba(54,32,21,0.28);">&#10022;&nbsp;&nbsp;Reply to ${safeReplyRecipient} &rarr;&nbsp;&nbsp;&#10022;</a>
            </td>
          </tr>
          <tr>
            <td style="padding:0 42px 42px 42px;text-align:center;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin:0 0 20px 0;border-collapse:collapse;">
                <tr>
                  <td style="width:44%;vertical-align:middle;"><div style="height:1px;background-color:rgba(75,48,33,0.18);background-image:linear-gradient(90deg,rgba(75,48,33,0) 0%,rgba(75,48,33,0.36) 100%);font-size:1px;line-height:1px;">&nbsp;</div></td>
                  <td align="center" style="width:12%;font-family:Georgia,serif;font-size:13px;line-height:1;color:#762F32;">&#10086;</td>
                  <td style="width:44%;vertical-align:middle;"><div style="height:1px;background-color:rgba(75,48,33,0.18);background-image:linear-gradient(90deg,rgba(75,48,33,0.36) 0%,rgba(75,48,33,0) 100%);font-size:1px;line-height:1px;">&nbsp;</div></td>
                </tr>
              </table>
              <p style="margin:0 0 4px 0;font-family:'Young Serif',Georgia,'Times New Roman',serif;font-size:13px;letter-spacing:1.4px;color:#362015;text-transform:uppercase;">
                KOSISO&#39;S ARCHIVE
              </p>
              <p style="margin:0 0 6px 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:9.5px;letter-spacing:1.8px;color:#6C4D35;text-transform:uppercase;">
                PRODUCT &middot; SYSTEMS &middot; DELIVERY
              </p>
              <p style="margin:0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:10.5px;letter-spacing:0.8px;">
                <a href="https://kosiso.site" target="_blank" style="color:#762F32;text-decoration:underline;">kosiso.site</a>
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
            </td>
          </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildEnquiryNotificationText(payload: ContactEmailPayload): string {
  const rawName = (payload.name || '').trim();
  const rawEmail = (payload.email || '').trim();
  const rawSubject = (payload.subject || '').trim();

  const displayName = rawName || 'Not provided';
  const replyRecipient = rawName || 'Sender';
  const displaySubject = rawSubject || 'General Enquiry';
  const replySubject = rawSubject ? `Re: ${rawSubject}` : 'Re: Your portfolio enquiry';
  const normalizedMessage = String(payload.message || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim();
  const replyMailto = rawEmail
    ? `mailto:${encodeURIComponent(rawEmail)}?subject=${encodeURIComponent(replySubject)}`
    : '';

  return `KOSISO'S ARCHIVE
CORRESPONDENCE · NEW ARRIVAL

A new dispatch has arrived.

A message has been submitted through the correspondence page of kosiso.site.

CORRESPONDENCE DETAILS
--------------------------------------------------
FROM
${displayName}

EMAIL
${rawEmail || 'Not provided'}

SUBJECT
${displaySubject}

RECEIVED
${payload.submittedAt || formatSubmissionTimestamp()}

THE MESSAGE
--------------------------------------------------
${normalizedMessage}
--------------------------------------------------

Reply to ${replyRecipient} ->${replyMailto ? `\n${replyMailto}` : ''}

KOSISO'S ARCHIVE
PRODUCT · SYSTEMS · DELIVERY
https://kosiso.site
`;
}

/**
 * Generates the sender confirmation acknowledgement letter sent to the form submitter.
 * Styled to match Kosiso's Archive (Young Serif headings, Special Elite typewriter body,
 * burnt-edge aged parchment with the vintage rose correspondence print as paper background,
 * embedded website-style oval buttons, and personal signature footer).
 */
export function buildAcknowledgementHtml(
  payload: ContactEmailPayload,
  options?: { imageSrc?: string }
): string {
  const rawName = (payload.name || '').trim();
  const greetingName = rawName || 'there';
  const safeGreetingName = escapeHtml(greetingName);
  const dynamicBgUrl =
    stripWrappingQuotes(process.env.EMAIL_BOTANICAL_IMAGE_URL || '') || BOTANICAL_PLATE.imageUrl;
  const safeBgUrl = escapeHtml(options?.imageSrc || dynamicBgUrl);

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>Your dispatch has arrived | Kosiso Amamchukwu</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link href="${EMAIL_GOOGLE_FONTS_URL}" rel="stylesheet" />
  <style type="text/css">
    @import url('${EMAIL_GOOGLE_FONTS_URL}');
  </style>
</head>
<body style="margin:0;padding:0;background-color:#E8DAC2;color:#4B3021;font-family:'Special Elite','Courier New',Courier,monospace;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#E8DAC2;">
    A note from my desk to yours. Thank you for writing.&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#E8DAC2" style="background-color:#E8DAC2;width:100%;margin:0;padding:0;">
    <tr>
      <td align="center" style="padding:36px 14px;">
        <!--[if mso]>
        <table role="presentation" width="580" align="center" border="0" cellspacing="0" cellpadding="0">
          <tr>
            <td>
        <![endif]-->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#EFE1C6" background="${safeBgUrl}" style="max-width:580px;width:100%;margin:0 auto;background-color:#EFE1C6;background-image:linear-gradient(180deg,#E8DAC2 0%,rgba(148,98,54,0.48) 2.2%,rgba(186,142,92,0.22) 5.5%,rgba(239,225,198,0) 11%,rgba(239,225,198,0) 89%,rgba(182,136,86,0.24) 94.5%,rgba(138,88,46,0.52) 97.8%,#E8DAC2 100%),linear-gradient(90deg,#E8DAC2 0%,rgba(148,98,54,0.46) 2.6%,rgba(186,142,92,0.20) 6%,rgba(239,225,198,0) 12%,rgba(239,225,198,0) 88%,rgba(182,136,86,0.22) 94%,rgba(138,88,46,0.50) 97.4%,#E8DAC2 100%),radial-gradient(ellipse 88% 88% at 50% 47%,rgba(246,236,216,0.72) 0%,rgba(239,225,198,0.64) 56%,rgba(176,132,82,0.48) 84%,rgba(114,70,36,0.58) 100%),url('${safeBgUrl}');background-size:100% 100%,100% 100%,100% 100%,cover;background-position:center center,center center,center center,center bottom;background-repeat:no-repeat,no-repeat,no-repeat,no-repeat;border:0;border-radius:28px 38px 32px 36px;box-shadow:inset 0 0 68px rgba(114,68,32,0.36),inset 0 0 26px rgba(88,50,22,0.24),0 0 30px rgba(124,78,38,0.18);text-align:left;border-collapse:separate;">
          <tr>
            <td style="padding:0;">
              <!--[if gte mso 9]>
              <v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:580px;">
                <v:fill type="frame" src="${safeBgUrl}" color="#EFE1C6" />
                <v:textbox style="mso-fit-shape-to-text:true" inset="0,0,0,0">
              <![endif]-->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;">
                <tr>
                  <td style="padding:40px 44px 18px 44px;">
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                      <tr>
                        <td align="left" valign="middle" style="font-family:'Special Elite','Courier New',Courier,monospace;font-size:10.5px;letter-spacing:2.2px;color:#4B3021;text-transform:uppercase;">
                          KOSISO AMAMCHUKWU
                        </td>
                        <td align="right" valign="middle" style="font-family:'Special Elite','Courier New',Courier,monospace;font-size:10px;letter-spacing:2px;color:#6C4D35;text-transform:uppercase;">
                          EST. 2026
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 44px;">
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                      <tr>
                        <td style="height:1px;background-color:rgba(75,48,33,0.18);background-image:linear-gradient(90deg,rgba(75,48,33,0) 0%,rgba(75,48,33,0.34) 50%,rgba(75,48,33,0) 100%);font-size:1px;line-height:1px;">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:34px 44px 26px 44px;text-align:center;">
                    <p style="margin:0 0 12px 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:10.5px;letter-spacing:2.4px;color:#762F32;text-transform:uppercase;">
                      CORRESPONDENCE &middot; ACKNOWLEDGEMENT
                    </p>
                    <h1 style="margin:0 0 10px 0;font-family:'Young Serif',Georgia,'Times New Roman',serif;font-size:32px;font-weight:400;line-height:1.15;letter-spacing:-0.3px;color:#362015;">
                      Your dispatch has arrived.
                    </h1>
                    <p style="margin:0;font-family:'Young Serif',Georgia,'Times New Roman',serif;font-style:italic;font-size:15.5px;line-height:1.5;color:#6C4D35;">
                      A note from my desk to yours.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 48px;">
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                      <tr>
                        <td style="width:44%;vertical-align:middle;"><div style="height:1px;background-color:rgba(75,48,33,0.18);background-image:linear-gradient(90deg,rgba(75,48,33,0) 0%,rgba(75,48,33,0.36) 100%);font-size:1px;line-height:1px;">&nbsp;</div></td>
                        <td align="center" style="width:12%;font-family:Georgia,serif;font-size:13px;line-height:1;color:#762F32;">&#10086;</td>
                        <td style="width:44%;vertical-align:middle;"><div style="height:1px;background-color:rgba(75,48,33,0.18);background-image:linear-gradient(90deg,rgba(75,48,33,0.36) 0%,rgba(75,48,33,0) 100%);font-size:1px;line-height:1px;">&nbsp;</div></td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:28px 46px 24px 46px;">
                    <h2 style="margin:0 0 18px 0;font-family:'Young Serif',Georgia,'Times New Roman',serif;font-size:22px;font-weight:400;line-height:1.3;color:#362015;">
                      Thank you for writing.
                    </h2>
                    <p style="margin:0 0 16px 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:14.5px;line-height:1.85;color:#362015;">
                      Hello ${safeGreetingName},
                    </p>
                    <p style="margin:0 0 16px 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:14.5px;line-height:1.85;color:#4B3021;">
                      Your message has made its way to me. Thank you for taking the time to reach out. I appreciate your interest in my work.
                    </p>
                    <p style="margin:0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:14.5px;line-height:1.85;color:#4B3021;">
                      I&#39;ll read through your note and get back to you as soon as I can.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:10px 44px 32px 44px;text-align:center;">
                    <p style="margin:0 0 16px 0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:10px;letter-spacing:2.2px;color:#762F32;text-transform:uppercase;">
                      UNTIL THEN, A FEW PLACES TO FIND ME
                    </p>
                    <div style="text-align:center;">
                      <a href="https://kosiso.site" target="_blank" style="display:inline-block;margin:5px 5px;padding:10px 22px;background-color:#F6ECD8;color:#362015;border:1px solid #6E503B;border-radius:999px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:13px;line-height:1.2;letter-spacing:0.4px;text-decoration:none;box-shadow:inset 0 0 0 2.5px #F6ECD8,inset 0 0 0 3.4px rgba(75,48,33,0.22),0 2px 6px rgba(54,32,21,0.12);">Portfolio</a>
                      <a href="https://www.linkedin.com/in/kosiso-amamchukwu/" target="_blank" style="display:inline-block;margin:5px 5px;padding:10px 22px;background-color:#F6ECD8;color:#362015;border:1px solid #6E503B;border-radius:999px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:13px;line-height:1.2;letter-spacing:0.4px;text-decoration:none;box-shadow:inset 0 0 0 2.5px #F6ECD8,inset 0 0 0 3.4px rgba(75,48,33,0.22),0 2px 6px rgba(54,32,21,0.12);">LinkedIn</a>
                      <a href="https://github.com/tinkerwkoko" target="_blank" style="display:inline-block;margin:5px 5px;padding:10px 22px;background-color:#F6ECD8;color:#362015;border:1px solid #6E503B;border-radius:999px;font-family:'Special Elite','Courier New',Courier,monospace;font-size:13px;line-height:1.2;letter-spacing:0.4px;text-decoration:none;box-shadow:inset 0 0 0 2.5px #F6ECD8,inset 0 0 0 3.4px rgba(75,48,33,0.22),0 2px 6px rgba(54,32,21,0.12);">GitHub</a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:4px 46px 26px 46px;text-align:center;">
                    <h2 style="margin:0;font-family:'Young Serif',Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;font-weight:400;line-height:1.45;color:#362015;">
                      Until our paths cross in conversation.
                    </h2>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 48px;">
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                      <tr>
                        <td style="width:44%;vertical-align:middle;"><div style="height:1px;background-color:rgba(75,48,33,0.18);background-image:linear-gradient(90deg,rgba(75,48,33,0) 0%,rgba(75,48,33,0.36) 100%);font-size:1px;line-height:1px;">&nbsp;</div></td>
                        <td align="center" style="width:12%;font-family:Georgia,serif;font-size:13px;line-height:1;color:#762F32;">&#10086;</td>
                        <td style="width:44%;vertical-align:middle;"><div style="height:1px;background-color:rgba(75,48,33,0.18);background-image:linear-gradient(90deg,rgba(75,48,33,0.36) 0%,rgba(75,48,33,0) 100%);font-size:1px;line-height:1px;">&nbsp;</div></td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:22px 44px 44px 44px;text-align:center;">
                    <p style="margin:0 0 6px 0;font-family:'Sacramento','Young Serif',Georgia,cursive;font-size:34px;font-weight:400;line-height:1.15;color:#762F32;">
                      Kosiso
                    </p>
                    <p style="margin:0;font-family:'Special Elite','Courier New',Courier,monospace;font-size:9.5px;line-height:1.7;letter-spacing:1.6px;color:#4B3021;text-transform:uppercase;">
                      TECHNICAL PRODUCT MANAGEMENT &middot; PRODUCT STRATEGY &middot; TECHNICAL DELIVERY
                    </p>
                  </td>
                </tr>
              </table>
              <!--[if gte mso 9]>
                </v:textbox>
              </v:rect>
              <![endif]-->
            </td>
          </tr>
        </table>
        <!--[if mso]>
            </td>
          </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildAcknowledgementText(payload: ContactEmailPayload): string {
  const rawName = (payload.name || '').trim();
  const greetingName = rawName || 'there';

  return `KOSISO AMAMCHUKWU
EST. 2026

CORRESPONDENCE · ACKNOWLEDGEMENT

Your dispatch has arrived.
A note from my desk to yours.

--------------------------------------------------

Thank you for writing.

Hello ${greetingName},

Your message has made its way to me. Thank you for taking the time to reach out. I appreciate your interest in my work.

I'll read through your note and get back to you as soon as I can.

UNTIL THEN, A FEW PLACES TO FIND ME
- Portfolio: https://kosiso.site
- LinkedIn: https://www.linkedin.com/in/kosiso-amamchukwu/
- GitHub: https://github.com/tinkerwkoko

Until our paths cross in conversation.

--------------------------------------------------
Kosiso
TECHNICAL PRODUCT MANAGEMENT · PRODUCT STRATEGY · TECHNICAL DELIVERY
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
    const resendApiKey = stripWrappingQuotes(process.env.RESEND_API_KEY || '');
    if (!resendApiKey || resendApiKey === 're_your_api_key_here') {
      console.error('[Contact API] Missing or placeholder RESEND_API_KEY environment variable.');
      return res.status(503).json({
        success: false,
        error:
          'The email dispatch service is temporarily unavailable. Please email kosiamamchukwu@gmail.com directly.'
      });
    }

    const contactEmail = sanitizeEnvEmail(process.env.CONTACT_EMAIL, 'kosiamamchukwu@gmail.com');
    const configuredFromAddress = formatFromAddress(process.env.RESEND_FROM_EMAIL);
    const testingFromAddress = 'Kosiso Amamchukwu <onboarding@resend.dev>';

    const emailPayload: ContactEmailPayload = {
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
      submittedAt: formatSubmissionTimestamp()
    };

    const resend = new Resend(resendApiKey);
    const notificationSubject = `New correspondence from ${trimmedName || 'Visitor'} | Kosiso's Archive`;
    const notificationHtml = buildEnquiryNotificationHtml(emailPayload);
    const notificationText = buildEnquiryNotificationText(emailPayload);

    const sendNotificationWithSender = async (fromAddress: string) => {
      const options = {
        from: fromAddress,
        to: [contactEmail],
        replyTo: trimmedEmail,
        subject: notificationSubject,
        html: notificationHtml,
        text: notificationText
      };
      try {
        let result: any = await resend.emails.send(options);
        if (isRateLimitError(result?.error)) {
          await delay(900);
          result = await resend.emails.send(options);
        }
        return result;
      } catch (err: any) {
        return { error: err };
      }
    };

    // 1. Dispatch primary notification email to Kosiso
    let activeFromAddress = configuredFromAddress;
    let sendResult = await sendNotificationWithSender(activeFromAddress);

    // If the configured sender domain is unverified/rejected, try any verified sending domain
    // on the Resend account first, then fall back cleanly to Resend's testing sender.
    if (shouldFallbackToTestingSender(sendResult?.error) && !isResendTestingDomain(activeFromAddress)) {
      const candidateSenders: string[] = [];
      const verifiedDomain = await findVerifiedResendDomain(resend);
      if (verifiedDomain) {
        const verifiedFrom = `Kosiso Amamchukwu <contact@${verifiedDomain}>`;
        if (verifiedFrom.toLowerCase() !== activeFromAddress.toLowerCase()) {
          candidateSenders.push(verifiedFrom);
        }
      }
      candidateSenders.push(testingFromAddress);

      for (const fallbackFrom of candidateSenders) {
        console.info(
          `[Contact API] Configured sender "${activeFromAddress}" unavailable in Resend; retrying owner notification via "${fallbackFrom}".`
        );
        await delay(600);
        const fallbackResult = await sendNotificationWithSender(fallbackFrom);
        sendResult = fallbackResult;
        if (!fallbackResult?.error) {
          activeFromAddress = fallbackFrom;
          break;
        }
        if (!shouldFallbackToTestingSender(fallbackResult?.error)) {
          break;
        }
      }
    }

    if (sendResult?.error) {
      console.error(
        '[Contact API] Primary dispatch failed:',
        sendResult.error?.message || sendResult.error
      );
      return res.status(502).json({
        success: false,
        error:
          'Unable to deliver your message right now. Please try again shortly or email kosiamamchukwu@gmail.com directly.'
      });
    }

    // 2. Dispatch confirmation receipt to the sender
    // Note: Resend's sandbox domain (onboarding@resend.dev) can only deliver to the Resend account owner.
    // Sending to external visitor addresses requires a verified custom domain (e.g. kosiso.site) in Resend.
    let acknowledgementSent = false;
    const canSendVisitorReceipt =
      !isResendTestingDomain(activeFromAddress) ||
      trimmedEmail.toLowerCase() === contactEmail.toLowerCase();

    if (canSendVisitorReceipt) {
      const ackOptions = {
        from: activeFromAddress,
        to: [trimmedEmail],
        replyTo: contactEmail,
        subject: 'Your dispatch has arrived | Kosiso Amamchukwu',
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
        console.info(
          '[Contact API] Visitor acknowledgement skipped/failed:',
          ackResult.error?.message || ackResult.error?.name || 'unknown error'
        );
      } else if (ackResult?.data?.id) {
        acknowledgementSent = true;
      }
    } else {
      console.info(
        '[Contact API] Skipped visitor acknowledgement because sender domain is not verified in Resend (using onboarding@resend.dev).'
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
