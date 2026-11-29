import { defineString } from 'firebase-functions/params';
import nodemailer from 'nodemailer';

/** Gmail SMTP via Google App Password (same mailbox as AIWEB Phone / Publisher). */
export const smtpHost = defineString('SMTP_HOST', { default: 'smtp.gmail.com' });
export const smtpPort = defineString('SMTP_PORT', { default: '587' });
export const smtpUser = defineString('SMTP_USER', { default: 'support@theaiwebcompany.com' });
export const smtpFrom = defineString('SMTP_FROM', { default: 'support@theaiwebcompany.com' });
export const smtpSecure = defineString('SMTP_SECURE', { default: 'false' });
export const smtpPass = defineString('SMTP_PASS', { default: '' });

export async function sendHtmlEmail(opts: {
  to: string;
  subject: string;
  text: string;
  html: string;
  context?: string;
}): Promise<{ sent: true } | { sent: false; reason: 'smtp_unconfigured' | 'smtp_failed' }> {
  const host = smtpHost.value().trim() || 'smtp.gmail.com';
  const user = smtpUser.value().trim();
  const pass = smtpPass.value();
  const from = (smtpFrom.value().trim() || user || 'support@theaiwebcompany.com').trim();
  if (!user || !pass) {
    console.warn('[smtpMail] SMTP not configured — skipping email.', {
      context: opts.context,
      to: opts.to,
    });
    return { sent: false, reason: 'smtp_unconfigured' };
  }

  const port = Number(smtpPort.value() || 587);
  const secure = smtpSecure.value() === 'true' || port === 465;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `AIWEB <${from}>`,
      replyTo: from,
      to: opts.to,
      subject: opts.subject,
      text: opts.text,
      html: opts.html,
    });
    return { sent: true };
  } catch (err) {
    console.warn('[smtpMail] send failed', opts.context, err instanceof Error ? err.message : err);
    return { sent: false, reason: 'smtp_failed' };
  }
}
