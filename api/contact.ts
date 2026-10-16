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
  // 1. Accept POST requests only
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

    // 2. Spam Honeypot Protection
    // If a bot filled out any honeypot field, silently acknowledge with 200 without sending
    if (website || _hp || _gotcha) {
      return res.status(200).json({
        success: true,
        message: 'Thank you! Your message has been received.'
      });
    }

    // 3. Validation & Sanitization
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

    // 4. Verify Resend Configuration
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey || resendApiKey.trim() === '' || resendApiKey === 're_your_api_key_here') {
      console.error('[Contact API] Missing or placeholder RESEND_API_KEY environment variable.');
      return res.status(503).json({
        success: false,
        error: 'The contact service is not configured yet. Please configure the RESEND_API_KEY environment variable in your deployment.'
      });
    }

    const contactEmail = process.env.CONTACT_EMAIL || 'kosiamamchukwu@gmail.com';
    const fromAddress = formatFromAddress(process.env.RESEND_FROM_EMAIL);

    const emailPayload = {
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'Portfolio Inquiry',
      message: trimmedMessage,
      submittedAt: new Date().toUTCString()
    };

    // 5. Initialize Resend & Send Notification to Kosi
    const resend = new Resend(resendApiKey);

    const emailSubject = `Portfolio enquiry from ${trimmedName}${trimmedSubject ? `: ${trimmedSubject}` : ''}`;

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [contactEmail],
      replyTo: trimmedEmail,
      subject: emailSubject,
      html: buildEnquiryNotificationHtml(emailPayload),
      text: buildEnquiryNotificationText(emailPayload)
    });

    if (error) {
      console.error('[Contact API] Resend dispatch error:', error);
      return res.status(502).json({
        success: false,
        error: error.message || 'Unable to dispatch email through Resend. Please verify your domain and API key.'
      });
    }

    // 6. Optional: Send visitor confirmation acknowledgement
    try {
      await resend.emails.send({
        from: fromAddress,
        to: [trimmedEmail],
        subject: 'Message received — Kosi Amamchukwu',
        html: buildAcknowledgementHtml(emailPayload),
        text: buildAcknowledgementText(emailPayload)
      });
    } catch (ackErr) {
      // Non-fatal: do not fail the request if auto-acknowledgement cannot be dispatched (e.g. sandbox recipient limits)
      console.warn('[Contact API] Optional visitor acknowledgement failed:', ackErr);
    }

    // 7. Successful delivery confirmation
    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
      id: data?.id
    });
  } catch (err: any) {
    console.error('[Contact API] Unhandled server error:', err);
    return res.status(500).json({
      success: false,
      error: 'An unexpected server error occurred while processing your message. Please try again later.'
    });
  }
}
