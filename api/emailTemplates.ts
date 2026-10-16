/**
 * Email templates for Kosi Amamchukwu portfolio inquiry notifications and auto-acknowledgements.
 * Designed with email-safe inline CSS, dark-mode inspired minimalism, and robust HTML escaping.
 */

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
  submittedAt?: string;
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
 * Generates the notification email HTML sent to Kosi's personal inbox.
 */
export function buildEnquiryNotificationHtml(payload: ContactEmailPayload): string {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject || 'Portfolio Inquiry');
  const safeMessage = escapeHtml(payload.message).replace(/\r\n|\n|\r/g, '<br />');
  const dateStr = payload.submittedAt || new Date().toUTCString();

  const replyMailto = `mailto:${encodeURIComponent(payload.email)}?subject=${encodeURIComponent(
    `Re: ${payload.subject || 'Portfolio Inquiry'}`
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Portfolio Message from ${safeName}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #050505; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #EDEDED; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #050505; padding: 40px 16px;">
    <tr>
      <td align="center">
        <!-- Main Container -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #0D0D0D; border: 1px solid #222222; border-radius: 8px; overflow: hidden; text-align: left;">
          
          <!-- Brand Header -->
          <tr>
            <td style="padding: 28px 32px; border-bottom: 1px solid #1C1C1C; background-color: #0A0A0A;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="font-size: 14px; font-weight: 700; letter-spacing: 1.5px; color: #FFFFFF; text-transform: uppercase;">KOSI AMAMCHUKWU</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; font-size: 10px; font-family: 'Courier New', Courier, monospace; letter-spacing: 1px; color: #888888; text-transform: uppercase; border: 1px solid #282828; padding: 4px 8px; border-radius: 4px; background-color: #141414;">PORTFOLIO INQUIRY</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Notification Banner -->
          <tr>
            <td style="padding: 32px 32px 16px 32px;">
              <h1 style="margin: 0 0 8px 0; font-size: 22px; font-weight: 600; color: #FFFFFF; line-height: 1.3;">
                You've received a new message
              </h1>
              <p style="margin: 0; font-size: 14px; color: #9E9E9E; line-height: 1.5;">
                A visitor submitted an inquiry through the contact form on <a href="https://kosiso.site" style="color: #CCCCCC; text-decoration: underline;">kosiso.site</a>.
              </p>
            </td>
          </tr>

          <!-- Sender Details Card -->
          <tr>
            <td style="padding: 16px 32px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #141414; border: 1px solid #222222; border-radius: 6px; padding: 18px 20px;">
                <tr>
                  <td style="padding-bottom: 10px;">
                    <span style="font-size: 11px; font-family: 'Courier New', Courier, monospace; color: #666666; text-transform: uppercase; display: block; margin-bottom: 3px;">Sender Name</span>
                    <span style="font-size: 14px; font-weight: 600; color: #FFFFFF;">${safeName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 10px;">
                    <span style="font-size: 11px; font-family: 'Courier New', Courier, monospace; color: #666666; text-transform: uppercase; display: block; margin-bottom: 3px;">Email Address</span>
                    <a href="${replyMailto}" style="font-size: 14px; color: #EDEDED; text-decoration: underline;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 10px;">
                    <span style="font-size: 11px; font-family: 'Courier New', Courier, monospace; color: #666666; text-transform: uppercase; display: block; margin-bottom: 3px;">Subject</span>
                    <span style="font-size: 14px; color: #E0E0E0;">${safeSubject}</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span style="font-size: 11px; font-family: 'Courier New', Courier, monospace; color: #666666; text-transform: uppercase; display: block; margin-bottom: 3px;">Received At</span>
                    <span style="font-size: 12px; color: #888888;">${dateStr}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td style="padding: 16px 32px 24px 32px;">
              <span style="font-size: 11px; font-family: 'Courier New', Courier, monospace; color: #888888; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 8px;">Message Content</span>
              <div style="background-color: #111111; border: 1px solid #242424; border-left: 3px solid #FFFFFF; border-radius: 4px; padding: 18px 20px; font-size: 14px; line-height: 1.6; color: #F0F0F0; white-space: normal; word-break: break-word;">
                ${safeMessage}
              </div>
            </td>
          </tr>

          <!-- Direct Reply Button -->
          <tr>
            <td style="padding: 8px 32px 32px 32px;">
              <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="border-radius: 4px; background-color: #FFFFFF;">
                    <a href="${replyMailto}" target="_blank" style="display: inline-block; padding: 12px 24px; font-size: 13px; font-weight: 600; color: #000000; text-decoration: none; border-radius: 4px; text-transform: none; letter-spacing: 0.2px;">
                      Reply to ${safeName} &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Subtle Footer -->
          <tr>
            <td style="padding: 20px 32px; border-top: 1px solid #1C1C1C; background-color: #080808; text-align: center;">
              <p style="margin: 0; font-size: 11px; color: #666666; font-family: 'Courier New', Courier, monospace;">
                Delivered via Resend for <a href="https://kosiso.site" style="color: #888888; text-decoration: none;">kosiso.site</a> &bull; Portfolio Inquiries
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

/**
 * Plain-text fallback for notification to Kosi.
 */
export function buildEnquiryNotificationText(payload: ContactEmailPayload): string {
  return `NEW PORTFOLIO INQUIRY - KOSI AMAMCHUKWU
==================================================

From: ${payload.name} (${payload.email})
Subject: ${payload.subject || 'Portfolio Inquiry'}
Received: ${payload.submittedAt || new Date().toUTCString()}
Source: https://kosiso.site

MESSAGE:
--------------------------------------------------
${payload.message}
--------------------------------------------------

To reply directly to this visitor, send an email to:
${payload.email}
`;
}

/**
 * Generates the acknowledgement email HTML sent to the visitor.
 */
export function buildAcknowledgementHtml(payload: ContactEmailPayload): string {
  const safeName = escapeHtml(payload.name);
  const safeMessage = escapeHtml(payload.message).replace(/\r\n|\n|\r/g, '<br />');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Message Received — Kosi Amamchukwu</title>
</head>
<body style="margin: 0; padding: 0; background-color: #050505; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #EDEDED; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #050505; padding: 40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 580px; background-color: #0D0D0D; border: 1px solid #222222; border-radius: 8px; overflow: hidden; text-align: left;">
          
          <!-- Header -->
          <tr>
            <td style="padding: 28px 32px; border-bottom: 1px solid #1C1C1C; background-color: #0A0A0A;">
              <span style="font-size: 14px; font-weight: 700; letter-spacing: 1.5px; color: #FFFFFF; text-transform: uppercase;">KOSI AMAMCHUKWU</span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px 32px 16px 32px;">
              <h1 style="margin: 0 0 16px 0; font-size: 20px; font-weight: 600; color: #FFFFFF;">
                Thank you for reaching out, ${safeName}.
              </h1>
              <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #B0B0B0;">
                I have received your message sent via my portfolio (<a href="https://kosiso.site" style="color: #FFFFFF; text-decoration: underline;">kosiso.site</a>).
              </p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B0B0B0;">
                I appreciate your interest and will review your note carefully. A copy of what you sent is included below for your records:
              </p>
            </td>
          </tr>

          <!-- Quoted Message -->
          <tr>
            <td style="padding: 12px 32px 28px 32px;">
              <div style="background-color: #141414; border: 1px solid #222222; border-left: 3px solid #666666; border-radius: 4px; padding: 16px 20px; font-size: 13px; line-height: 1.6; color: #D0D0D0; word-break: break-word;">
                ${safeMessage}
              </div>
            </td>
          </tr>

          <!-- Sign-off -->
          <tr>
            <td style="padding: 0 32px 32px 32px;">
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #E0E0E0;">
                Best regards,<br>
                <strong style="color: #FFFFFF;">Kosi Amamchukwu</strong><br>
                <span style="font-size: 12px; color: #888888;">Product Management & Systems Architecture</span><br>
                <a href="https://kosiso.site" style="font-size: 12px; color: #888888; text-decoration: underline;">kosiso.site</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 16px 32px; border-top: 1px solid #1C1C1C; background-color: #080808; text-align: center;">
              <p style="margin: 0; font-size: 11px; color: #555555; font-family: 'Courier New', Courier, monospace;">
                Automated acknowledgement &bull; Please do not reply directly to this automated receipt.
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

/**
 * Plain-text fallback for visitor acknowledgement.
 */
export function buildAcknowledgementText(payload: ContactEmailPayload): string {
  return `Hello ${payload.name},

Thank you for reaching out through my portfolio (https://kosiso.site).

I have received your message and will review it carefully. Below is a copy of the inquiry you submitted:

--------------------------------------------------
${payload.message}
--------------------------------------------------

Best regards,
Kosi Amamchukwu
Product Management & Systems Architecture
https://kosiso.site
`;
}
