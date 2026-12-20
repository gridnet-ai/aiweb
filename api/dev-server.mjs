/**
 * Local API for Vite dev (`npm run dev:api`).
 * - Legacy Stripe checkout stubs
 * - Browser launch waitlist via Gmail SMTP (Google App Password)
 */
import http from 'node:http';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const nodemailer = require('../functions/node_modules/nodemailer');

const PORT = Number(process.env.API_PORT || 8787);
const SITE_ORIGIN = process.env.SITE_ORIGIN || 'http://localhost:5173';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PRICE_BY_PLAN = {
  business_500: process.env.STRIPE_PRICE_BUSINESS_500 || 'price_1USLPKDSe2OspJOfHSKBL8Wb',
  seller: process.env.STRIPE_PRICE_SELLER || 'price_1US0VfDSe2OspJOfV6KzhwmZ',
  business: process.env.STRIPE_PRICE_BUSINESS,
  agency: process.env.STRIPE_PRICE_AGENCY,
  agency_pro: process.env.STRIPE_PRICE_AGENCY_PRO,
};

function randomSuffix(len = 8) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  let out = '';
  for (let i = 0; i < len; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return out;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function sendHtmlEmail({ to, subject, text, html, context }) {
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const user = (process.env.SMTP_USER || '').trim();
  const pass = process.env.SMTP_PASS || '';
  const from = (process.env.SMTP_FROM || user || 'support@theaiwebcompany.com').trim();
  if (!user || !pass) {
    console.warn('[smtpMail] SMTP not configured — skipping email.', { context, to });
    return { sent: false, reason: 'smtp_unconfigured' };
  }
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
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
      to,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.warn('[smtpMail] send failed', context, err instanceof Error ? err.message : err);
    return { sent: false, reason: 'smtp_failed' };
  }
}

async function createCheckoutSession({ planId, priceId, secret }) {
  const params = new URLSearchParams();
  params.set('mode', 'subscription');
  params.set('success_url', `${SITE_ORIGIN}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  params.set('cancel_url', `${SITE_ORIGIN}/checkout/canceled`);
  params.set('allow_promotion_codes', 'true');
  params.set('billing_address_collection', 'auto');
  params.set('integration_identifier', `publisher-pricing-${randomSuffix()}`);
  params.set('line_items[0][price]', priceId);
  params.set('line_items[0][quantity]', '1');
  params.set('metadata[planId]', planId);
  params.set('metadata[product]', 'aiweb-publisher');
  params.set('subscription_data[metadata][planId]', planId);
  params.set('subscription_data[metadata][product]', 'aiweb-publisher');

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secret}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString(),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error?.message || `Stripe error ${res.status}`);
  }
  return data;
}

async function handleBrowserLaunchWaitlist(body) {
  const email = String(body.email || '')
    .trim()
    .toLowerCase();
  const source = String(body.source || 'website')
    .trim()
    .slice(0, 120);
  const page = String(body.page || '')
    .trim()
    .slice(0, 240);

  if (!email || !EMAIL_RE.test(email)) {
    return { status: 400, body: { error: 'A valid email is required.' } };
  }

  const notifyTo = (process.env.SMTP_FROM || 'support@theaiwebcompany.com').trim();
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
    subject: 'AIWEB Browser launch waitlist',
    text,
    html,
    context: 'browser-launch-waitlist-notify',
  });

  if (!notify.sent) {
    return {
      status: notify.reason === 'smtp_unconfigured' ? 503 : 502,
      body: {
        error:
          notify.reason === 'smtp_unconfigured'
            ? 'Waitlist email is not configured yet.'
            : 'Could not send waitlist signup. Try again shortly.',
      },
    };
  }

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

  return { status: 200, body: { ok: true } };
}

async function handlePhizzyWaitlist(body) {
  const email = String(body.email || '')
    .trim()
    .toLowerCase();
  const source = String(body.source || 'website')
    .trim()
    .slice(0, 120);
  const page = String(body.page || '')
    .trim()
    .slice(0, 240);

  if (!email || !EMAIL_RE.test(email)) {
    return { status: 400, body: { error: 'A valid email is required.' } };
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
    return {
      status: welcome.reason === 'smtp_unconfigured' ? 503 : 502,
      body: {
        error:
          welcome.reason === 'smtp_unconfigured'
            ? 'Waitlist email is not configured yet.'
            : 'Could not send the welcome email. Try again shortly.',
      },
    };
  }

  const notifyTo = (process.env.SMTP_FROM || 'support@theaiwebcompany.com').trim();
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

  return { status: 200, body: { ok: true } };
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', SITE_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);

  if (req.method === 'POST' && url.pathname === '/api/browser-launch-waitlist') {
    try {
      const raw = await readBody(req);
      const body = raw ? JSON.parse(raw) : {};
      const result = await handleBrowserLaunchWaitlist(body);
      json(res, result.status, result.body);
    } catch (err) {
      console.error(err);
      json(res, 500, { error: err instanceof Error ? err.message : 'Waitlist failed' });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/phizzy-waitlist') {
    try {
      const raw = await readBody(req);
      const body = raw ? JSON.parse(raw) : {};
      const result = await handlePhizzyWaitlist(body);
      json(res, result.status, result.body);
    } catch (err) {
      console.error(err);
      json(res, 500, { error: err instanceof Error ? err.message : 'Waitlist failed' });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/create-checkout-session') {
    try {
      const raw = await readBody(req);
      const body = raw ? JSON.parse(raw) : {};
      const planId = String(body.planId || '');
      const priceId = PRICE_BY_PLAN[planId];
      const secret = process.env.STRIPE_SECRET_KEY;

      if (!secret) {
        json(res, 500, { error: 'STRIPE_SECRET_KEY is not set' });
        return;
      }
      if (!priceId) {
        json(res, 400, { error: 'Unknown plan or missing STRIPE_PRICE_* env' });
        return;
      }

      const session = await createCheckoutSession({ planId, priceId, secret });
      json(res, 200, { url: session.url });
    } catch (err) {
      console.error(err);
      json(res, 500, { error: err instanceof Error ? err.message : 'Checkout failed' });
    }
    return;
  }

  json(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Corp API listening on http://localhost:${PORT}`);
});
