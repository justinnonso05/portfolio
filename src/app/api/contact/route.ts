import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().optional().default(''),
  email: z.string().trim().email('Valid email is required'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters'),
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function sendBrevoEmail({
  apiKey,
  sender,
  to,
  replyTo,
  subject,
  htmlContent,
  textContent,
}: {
  apiKey: string;
  sender: { name: string; email: string };
  to: { name?: string; email: string }[];
  replyTo?: { name?: string; email: string };
  subject: string;
  htmlContent: string;
  textContent?: string;
}) {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'api-key': apiKey,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      sender,
      to,
      replyTo,
      subject,
      htmlContent,
      textContent,
    }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      `Brevo API error (${res.status}): ${errorData ? JSON.stringify(errorData) : res.statusText}`
    );
  }

  return await res.json().catch(() => ({}));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0]?.message || 'Invalid form submission' },
        { status: 400 }
      );
    }

    const { name, email, message } = result.data;
    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL || 'justin@justinch.dev';
    const notificationRecipient = process.env.CONTACT_NOTIFICATION_EMAIL || 'chinonsoali2005@gmail.com';

    if (!apiKey) {
      console.warn('BREVO_API_KEY is not defined. Logging contact message:', {
        name,
        email,
        message,
      });
      return NextResponse.json({
        ok: true,
        message: 'Message received (API key not configured in development mode)',
      });
    }

    const hasName = Boolean(name && name.trim().length > 0);
    const senderDisplayName = hasName ? name.trim() : email;
    const greetingName = hasName ? name.trim() : 'there';
    const escapedName = escapeHtml(senderDisplayName);
    const escapedGreeting = escapeHtml(greetingName);
    const escapedEmail = escapeHtml(email);
    const escapedMessage = escapeHtml(message);

    // 1. Notification Email to Justin
    const notificationHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Inquiry</title></head>
<body style="margin: 0; padding: 24px; background-color: #09090A; color: #ECE8E0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background-color: #101012; border: 1px solid #27272B; border-radius: 4px; overflow: hidden;">
    <tr>
      <td style="padding: 24px 32px; border-bottom: 1px solid #27272B;">
        <span style="font-family: monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #E07A3F;">PORTFOLIO INQUIRY</span>
        <h2 style="margin: 8px 0 0; font-size: 20px; font-weight: 600; color: #ECE8E0;">New message from ${escapedName}</h2>
      </td>
    </tr>
    <tr>
      <td style="padding: 32px;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 24px;">
          <tr>
            <td style="padding-bottom: 12px; font-size: 14px; color: #8E8E96; width: 80px;">Sender:</td>
            <td style="padding-bottom: 12px; font-size: 14px; color: #ECE8E0; font-weight: 500;">${escapedName}</td>
          </tr>
          <tr>
            <td style="padding-bottom: 12px; font-size: 14px; color: #8E8E96;">Email:</td>
            <td style="padding-bottom: 12px; font-size: 14px; color: #E07A3F;">
              <a href="mailto:${escapedEmail}" style="color: #E07A3F; text-decoration: none;">${escapedEmail}</a>
            </td>
          </tr>
        </table>
        <div style="font-size: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.08em; color: #8E8E96; margin-bottom: 8px;">Message Content</div>
        <div style="background-color: #19191C; border: 1px solid #27272B; border-radius: 2px; padding: 20px; font-size: 15px; line-height: 1.6; color: #ECE8E0; white-space: pre-wrap;">${escapedMessage}</div>
        <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #27272B; text-align: center;">
          <a href="mailto:${escapedEmail}?subject=Re:%20Inquiry%20via%20portfolio" style="display: inline-block; padding: 12px 24px; background-color: #E07A3F; color: #1A0E06; font-size: 14px; font-weight: 600; text-decoration: none; border-radius: 2px;">Reply to ${escapedName}</a>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>
    `.trim();

    // 2. Confirmation Auto-Reply to the Sender
    const confirmationHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Message Received</title></head>
<body style="margin: 0; padding: 24px; background-color: #09090A; color: #ECE8E0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background-color: #101012; border: 1px solid #27272B; border-radius: 4px; overflow: hidden;">
    <tr>
      <td style="padding: 24px 32px; border-bottom: 1px solid #27272B;">
        <span style="font-family: monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #E07A3F;">JUSTIN CHINONSO</span>
        <h2 style="margin: 8px 0 0; font-size: 20px; font-weight: 600; color: #ECE8E0;">Thanks for reaching out!</h2>
      </td>
    </tr>
    <tr>
      <td style="padding: 32px; font-size: 15px; line-height: 1.65; color: #ECE8E0;">
        <p style="margin: 0 0 16px;">Hi ${escapedGreeting},</p>
        <p style="margin: 0 0 16px; color: #8E8E96;">
          Thank you for sending a message through my portfolio. I have received your message and will review it and get back to you as soon as I can.
        </p>
        <div style="margin: 24px 0; background-color: #19191C; border-left: 2px solid #E07A3F; padding: 16px; border-radius: 0 2px 2px 0;">
          <div style="font-family: monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #8E8E96; margin-bottom: 6px;">Your message:</div>
          <div style="color: #ECE8E0; font-size: 14px; white-space: pre-wrap;">${escapedMessage}</div>
        </div>
        <p style="margin: 24px 0 0; color: #8E8E96;">
          Best regards,<br>
          <strong style="color: #ECE8E0;">Justin Chinonso</strong><br>
          <span style="font-family: monospace; font-size: 12px; color: #8E8E96;">Backend Engineer & Fullstack Developer</span>
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding: 16px 32px; background-color: #19191C; border-top: 1px solid #27272B; text-align: center; font-family: monospace; font-size: 11px; color: #8E8E96;">
        <a href="https://justinch.dev" style="color: #E07A3F; text-decoration: none;">justinch.dev</a> &bull; <a href="https://github.com/justinnonso05/" style="color: #8E8E96; text-decoration: none;">GitHub</a> &bull; <a href="https://linkedin.com/in/justin-chinonso" style="color: #8E8E96; text-decoration: none;">LinkedIn</a>
      </td>
    </tr>
  </table>
</body>
</html>
    `.trim();

    // Send both in parallel
    const [notifResult, confirmResult] = await Promise.allSettled([
      sendBrevoEmail({
        apiKey,
        sender: { name: 'Justin Chinonso Portfolio', email: senderEmail },
        to: [{ name: 'Justin Chinonso', email: notificationRecipient }],
        replyTo: { name: hasName ? name.trim() : undefined, email },
        subject: `New portfolio inquiry from ${senderDisplayName}`,
        htmlContent: notificationHtml,
        textContent: `From: ${senderDisplayName} (${email})\n\nMessage:\n${message}`,
      }),
      sendBrevoEmail({
        apiKey,
        sender: { name: 'Justin Chinonso', email: senderEmail },
        to: [{ name: hasName ? name.trim() : undefined, email }],
        replyTo: { name: 'Justin Chinonso', email: senderEmail },
        subject: 'Message received — Justin Chinonso',
        htmlContent: confirmationHtml,
        textContent: `Hi ${greetingName},\n\nThank you for reaching out through my portfolio. I have received your message and will review it and get back to you as soon as I can.\n\nYour message:\n${message}\n\nBest regards,\nJustin Chinonso`,
      }),
    ]);

    if (notifResult.status === 'rejected') {
      console.error('Failed to send notification email via Brevo:', notifResult.reason);
      throw notifResult.reason;
    }

    if (confirmResult.status === 'rejected') {
      console.warn('Failed to send confirmation email to sender via Brevo:', confirmResult.reason);
      // We don't fail the entire submission if the confirmation fails, as long as Justin received the notification
    }

    return NextResponse.json({ ok: true, message: 'Message sent successfully' });
  } catch (error: any) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      {
        error:
          error?.message ||
          'An error occurred while sending the message. Please feel free to email directly.',
      },
      { status: 500 }
    );
  }
}
