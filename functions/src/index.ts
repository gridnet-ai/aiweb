/**
 * Company site API. Publisher Subscribe does not run here — Checkout is
 * created on the signed-in Publisher account so Stripe webhooks attach a uid.
 *
 * Live Stripe URL (hostname on this site): POST /api/stripe/webhook
 * Forwards the raw Stripe payload to Publisher, which verifies the signature
 * and writes plan status. Corporate Firebase is Spark and cannot hold Stripe secrets.
 *
 * Browser launch waitlist: POST /api/browser-launch-waitlist
 * Notifies support@ via Gmail SMTP (Google App Password) until the signed
 * Browser installer is public.
 *
 * Phizzy waitlist: POST /api/phizzy-waitlist
 * Sends a welcome email to the subscriber and notifies support@.
 */
import { onRequest } from 'firebase-functions/v2/https';
import { defineString } from 'firebase-functions/params';
import { sendHtmlEmail, smtpFrom } from './lib/smtpMail';

const siteOrigin = defineString('SITE_ORIGIN', {
  default: 'https://www.theaiwebcompany.com',
});

const publisherWebhook = defineString('PUBLISHER_STRIPE_WEBHOOK_URL', {
  default: 'https://publisher.theaiwebcompany.com/api/stripe/webhook',
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isStripeWebhookPath(path: string): boolean {
  return (
    path === '/api/stripe/webhook' ||
    path === '/stripe/webhook' ||
    path.endsWith('/api/stripe/webhook')
  );
}

function isWaitlistPath(path: string): boolean {
  return (
    path === '/api/browser-launch-waitlist' ||
    path === '/browser-launch-waitlist' ||
    path.endsWith('/api/browser-launch-waitlist')
  );
}

function isPhizzyWaitlistPath(path: string): boolean {
  return (
    path === '/api/phizzy-waitlist' ||
    path === '/phizzy-waitlist' ||
    path.endsWith('/api/phizzy-waitlist')
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function handleBrowserLaunchWaitlist(
  req: { body?: unknown },
  res: {
    status: (code: number) => { json: (body: unknown) => void };
  },
): Promise<void> {
  const body =
    req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
  const email = String(body.email ?? '')
    .trim()
    .toLowerCase();
  const source = String(body.source ?? 'website')
    .trim()
    .slice(0, 120);
  const page = String(body.page ?? '')
    .trim()
    .slice(0, 240);

  if (!email || !EMAIL_RE.test(email)) {
    res.status(400).json({ error: 'A valid email is required.' });
    return;
  }

  const notifyTo = (smtpFrom.value().trim() || 'support@theaiwebcompany.com').trim();
  const subject = 'AIWEB Browser launch waitlist';
  const detailLines = [
    `Email: ${email}`,
    source ? `Source: ${source}` : '',
    page ? `Page: ${page}` : '',
    `When: ${new Date().toISOString()}`,
  ].filter(Boolean);
  const text = ['New Browser launch signup.', '', ...detailLines].join('\n');
  const html = `<p><strong>New Browser launch signup</strong></p><ul>${detailLines
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join('')}</ul>`;

  const notify = await sendHtmlEmail({
    to: notifyTo,
    subject,
    text,
    html,
    context: 'browser-launch-waitlist-notify',
  });

  if (!notify.sent) {
    const status = notify.reason === 'smtp_unconfigured' ? 503 : 502;
    res.status(status).json({
      error:
        notify.reason === 'smtp_unconfigured'
          ? 'Waitlist email is not configured yet.'
          : 'Could not send waitlist signup. Try again shortly.',
    });
    return;
  }

  // Best-effort confirmation to the subscriber — signup already recorded via support inbox.
  const browserUrl = 'https://www.theaiwebcompany.com/browser';
  void sendHtmlEmail({
    to: email,
    subject: 'You’re on the list — AIWEB Browser',
    text: [
      'Thanks for joining the AIWEB Browser launch list.',
      '',
      'We’re launching soon — we’ll email you when download opens.',
      '',
      'AIWEB Browser is Google Chrome for AI.',
      '',
      `Learn more: ${browserUrl}`,
      '',
      'Questions? Reply to this email or write support@theaiwebcompany.com.',
      '',
      '— The AIWEB team',
    ].join('\n'),
    html: [
      '<div style="font-family:Georgia,\'Times New Roman\',serif;font-size:16px;line-height:1.5;color:#14181e;max-width:32rem;">',
      '<p style="margin:0 0 1rem;">Thanks for joining the <strong>AIWEB Browser</strong> launch list.</p>',
      '<p style="margin:0 0 1rem;">We’re launching soon — we’ll email you when download opens.</p>',
      '<p style="margin:0 0 1rem;">AIWEB Browser is Google Chrome for AI.</p>',
      `<p style="margin:0 0 1rem;"><a href="${browserUrl}" style="color:#14181e;">See AIWEB Browser</a></p>`,
      '<p style="margin:0 0 1rem;">Questions? Reply to this email or write <a href="mailto:support@theaiwebcompany.com" style="color:#14181e;">support@theaiwebcompany.com</a>.</p>',
      '<p style="margin:0;">— The AIWEB team</p>',
      '</div>',
    ].join(''),
    context: 'browser-launch-waitlist-confirm',
  });

  res.status(200).json({ ok: true });
}

async function handlePhizzyWaitlist(
  req: { body?: unknown },
  res: {
    status: (code: number) => { json: (body: unknown) => void };
  },
): Promise<void> {
  const body =
    req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
  const email = String(body.email ?? '')
    .trim()
    .toLowerCase();
  const source = String(body.source ?? 'website')
    .trim()
    .slice(0, 120);
  const page = String(body.page ?? '')
    .trim()
    .slice(0, 240);

  if (!email || !EMAIL_RE.test(email)) {
    res.status(400).json({ error: 'A valid email is required.' });
    return;
  }

  const homeUrl = 'https://www.theaiwebcompany.com/';
  const welcome = await sendHtmlEmail({
    to: email,
    subject: 'Welcome to the Phizzy waitlist',
    text: [
      'Welcome to the Phizzy waitlist.',
      '',
      'You’re on the list for Phizzy, the physical AI agent designed to sit on your desk or live in your building.',
      '',
      'We’ll email you as Phizzy moves toward launch.',
      '',
      `See Phizzy: ${homeUrl}`,
      '',
      'Questions? Reply to this email or write support@theaiwebcompany.com.',
      '',
      'AI Web Company',
      '110 E Houston Street, 3rd Floor',
      'San Antonio, TX 78205',
      '',
      '— The AIWEB team',
    ].join('\n'),
    html: [
      '<div style="font-family:Georgia,\'Times New Roman\',serif;font-size:16px;line-height:1.5;color:#14181e;max-width:32rem;">',
      '<p style="margin:0 0 1rem;"><strong>Welcome to the Phizzy waitlist.</strong></p>',
      '<p style="margin:0 0 1rem;">You’re on the list for Phizzy, the physical AI agent designed to sit on your desk or live in your building.</p>',
      '<p style="margin:0 0 1rem;">We’ll email you as Phizzy moves toward launch.</p>',
      `<p style="margin:0 0 1rem;"><a href="${homeUrl}" style="color:#14181e;">See Phizzy</a></p>`,
      '<p style="margin:0 0 1rem;">Questions? Reply to this email or write <a href="mailto:support@theaiwebcompany.com" style="color:#14181e;">support@theaiwebcompany.com</a>.</p>',
      '<p style="margin:0 0 0.35rem;">AI Web Company<br>110 E Houston Street, 3rd Floor<br>San Antonio, TX 78205</p>',
      '<p style="margin:1rem 0 0;">— The AIWEB team</p>',
      '</div>',
    ].join(''),
    context: 'phizzy-waitlist-welcome',
  });

  if (!welcome.sent) {
    const status = welcome.reason === 'smtp_unconfigured' ? 503 : 502;
    res.status(status).json({
      error:
        welcome.reason === 'smtp_unconfigured'
          ? 'Waitlist email is not configured yet.'
          : 'Could not send the welcome email. Try again shortly.',
    });
    return;
  }

  const notifyTo = (smtpFrom.value().trim() || 'support@theaiwebcompany.com').trim();
  const detailLines = [
    `Email: ${email}`,
    source ? `Source: ${source}` : '',
    page ? `Page: ${page}` : '',
    `When: ${new Date().toISOString()}`,
  ].filter(Boolean);
  void sendHtmlEmail({
    to: notifyTo,
    subject: 'Phizzy waitlist signup',
    text: ['New Phizzy waitlist signup.', '', ...detailLines].join('\n'),
    html: `<p><strong>New Phizzy waitlist signup</strong></p><ul>${detailLines
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join('')}</ul>`,
    context: 'phizzy-waitlist-notify',
  });

  res.status(200).json({ ok: true });
}

export const api = onRequest(
  {
    cors: false,
    region: 'us-central1',
    memory: '256MiB',
    timeoutSeconds: 60,
  },
  async (req, res) => {
    const origin = siteOrigin.value();
    const path = req.path || '';

    if (isStripeWebhookPath(path)) {
      if (req.method !== 'POST') {
        res.status(405).send('Method not allowed');
        return;
      }
      const sig = req.headers['stripe-signature'];
      if (!sig || typeof sig !== 'string') {
        res.status(400).send('Missing stripe-signature');
        return;
      }
      const rawBody = req.rawBody;
      if (!rawBody) {
        res.status(400).send('Missing raw body');
        return;
      }
      try {
        const upstream = await fetch(publisherWebhook.value(), {
          method: 'POST',
          headers: {
            'content-type':
              typeof req.headers['content-type'] === 'string'
                ? req.headers['content-type']
                : 'application/json',
            'stripe-signature': sig,
          },
          body: new Uint8Array(rawBody),
        });
        const text = await upstream.text();
        const contentType = upstream.headers.get('content-type');
        if (contentType) res.set('Content-Type', contentType);
        res.status(upstream.status).send(text);
      } catch (err) {
        console.error('[api] stripe webhook forward failed', err);
        res.status(502).send('Webhook forward failed');
      }
      return;
    }

    res.set('Access-Control-Allow-Origin', origin);
    res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.status(204).send('');
      return;
    }

    if (req.method === 'POST' && isWaitlistPath(path)) {
      await handleBrowserLaunchWaitlist(req, res);
      return;
    }

    if (req.method === 'POST' && isPhizzyWaitlistPath(path)) {
      await handlePhizzyWaitlist(req, res);
      return;
    }

    const isCheckout =
      req.method === 'POST' &&
      (path === '/create-checkout-session' ||
        path === '/api/create-checkout-session' ||
        path.endsWith('/create-checkout-session'));

    if (isCheckout) {
      res.status(410).json({
        error: 'Subscribe from Publisher after choosing a plan on /pricing.',
        pricing: `${origin}/pricing`,
        publisher: 'https://publisher.theaiwebcompany.com/publisher',
      });
      return;
    }

    res.status(404).json({ error: 'Not found' });
  },
);
