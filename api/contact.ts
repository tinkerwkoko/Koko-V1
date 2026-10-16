import { Resend } from 'resend';
import {
  buildEnquiryNotificationHtml,
  buildEnquiryNotificationText,
  buildAcknowledgementHtml,
  buildAcknowledgementText
} from './emailTemplates.js';

// Standard RFC 5322 compliant email regex
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/**
 * Helper to safely extract JSON body in serverless or Express environments.
 */
async function parseRequestBody(req: any): Promise<any> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }

  // Fallback: Read stream if body hasn't been parsed yet
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk: any) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

/**
 * Format the sender address with display name if needed.
 */
function formatFromAddress(fromEnv?: string): string {
  const fallback = 'contact@kosiso.site';
  const email = (fromEnv || fallback).trim();
  if (email.includes('<') && email.includes('>')) {
    return email;
  }
  return `Kosi Amamchukwu Portfolio <${email}>`;
}

/**
 * Main Contact Form API Handler
 * Compatible with Vercel Serverless Functions and Express.
 */
export default async function handler(req: any, res: any) {
  // 1. Set CORS headers for cross-origin or domain redirect scenarios (e.g. kosiso.site <-> www.kosiso.site)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  // 2. Accept POST requests only
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      error: 'Method Not Allowed. Only POST requests are supported.'
    });
  }

  try {
    const body = await parseRequestBody(req);

    if (!body || typeof body !== 'object') {
      return res.status(400).json({
        success: false,
        error: 'Invalid request body. Expected JSON payload.'
      });
    }

    const {
      name,
      email,
      subject,
      message,
      // Honeypot fields for anti-spam bots
      website,
      _hp,
      _gotcha
    } = body;

    // 3. Spam Honeypot Protection
    // If a bot filled out any honeypot field, silently acknowledge with 200 without sending
    if (website || _hp || _gotcha) {
      return res.status(200).json({
        success: true,
        message: 'Thank you! Your message has been received.'
      });
    }

    // 4. Validation & Sanitization
    const trimmedName = typeof name === 'string' ? name.trim() : '';
    const trimmedEmail = typeof email === 'string' ? email.trim() : '';
    const trimmedSubject = typeof subject === 'string' ? subject.trim() : '';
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

    // 5. Verify Resend Configuration
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey || resendApiKey.trim() === '' || resendApiKey === 're_your_api_key_here') {
      console.error('[Contact API] Missing or placeholder RESEND_API_KEY environment variable.');
      return res.status(503).json({
        success: false,
        error: 'The contact service is not configured yet. Please configure the RESEND_API_KEY environment variable in your deployment.'
      });
    }

    const contactEmail = process.env.CONTACT_EMAIL || 'kosiamamchukwu@gmail.com';
    const configuredFromAddress = formatFromAddress(process.env.RESEND_FROM_EMAIL);

    const emailPayload = {
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'Portfolio Inquiry',
      message: trimmedMessage,
      submittedAt: new Date().toUTCString()
    };

    // 6. Initialize Resend & Send Notification to Kosi
    const resend = new Resend(resendApiKey);
    const emailSubject = `Portfolio enquiry from ${trimmedName}${trimmedSubject ? `: ${trimmedSubject}` : ''}`;

    let sendResult: any = null;
    let fallbackUsed = false;

    try {
      sendResult = await resend.emails.send({
        from: configuredFromAddress,
        to: [contactEmail],
        replyTo: trimmedEmail,
        subject: emailSubject,
        html: buildEnquiryNotificationHtml(emailPayload),
        text: buildEnquiryNotificationText(emailPayload)
      });
    } catch (sendErr: any) {
      console.warn('[Contact API] Primary send attempt error:', sendErr);
      sendResult = { error: sendErr };
    }

    // Check if primary send failed due to unverified custom domain in Resend
    const isDomainUnverified =
      sendResult?.error &&
      (sendResult.error.message?.toLowerCase().includes('not verified') ||
       sendResult.error.message?.toLowerCase().includes('verify your domain') ||
       sendResult.error.statusCode === 403);

    if (isDomainUnverified) {
      console.warn(
        `[Contact API] Domain in "${configuredFromAddress}" is not yet verified in Resend. Attempting delivery fallback via onboarding@resend.dev to ${contactEmail}...`
      );
      try {
        const fallbackFrom = 'Kosi Amamchukwu Portfolio <onboarding@resend.dev>';
        sendResult = await resend.emails.send({
          from: fallbackFrom,
          to: [contactEmail],
          replyTo: trimmedEmail,
          subject: emailSubject,
          html: buildEnquiryNotificationHtml(emailPayload),
          text: buildEnquiryNotificationText(emailPayload)
        });
        if (!sendResult.error) {
          fallbackUsed = true;
          console.log('[Contact API] Successfully dispatched email via onboarding@resend.dev fallback!');
        }
      } catch (fallbackErr) {
        console.error('[Contact API] Fallback via onboarding@resend.dev also failed:', fallbackErr);
      }
    }

    if (sendResult?.error) {
      console.error('[Contact API] Resend dispatch error:', sendResult.error);
      return res.status(502).json({
        success: false,
        error:
          sendResult.error.message ||
          'Unable to dispatch email through Resend. Please verify your domain in Resend and check your API key.'
      });
    }

    // 7. Optional: Send visitor confirmation acknowledgement
    // Only attempt if custom domain is verified (Resend onboarding domain only allows sending to the account owner's email)
    if (!fallbackUsed) {
      try {
        await resend.emails.send({
          from: configuredFromAddress,
          to: [trimmedEmail],
          subject: 'Message received — Kosi Amamchukwu',
          html: buildAcknowledgementHtml(emailPayload),
          text: buildAcknowledgementText(emailPayload)
        });
      } catch (ackErr) {
        console.warn('[Contact API] Optional visitor acknowledgement failed:', ackErr);
      }
    }

    // 8. Successful delivery confirmation
    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
      id: sendResult?.data?.id,
      note: fallbackUsed
        ? 'Delivered via Resend testing domain while kosiso.site DNS verification is completing in Namecheap.'
        : undefined
    });
  } catch (err: any) {
    console.error('[Contact API] Unhandled server error:', err);
    return res.status(500).json({
      success: false,
      error: 'An unexpected server error occurred while processing your message. Please try again later.'
    });
  }
}
