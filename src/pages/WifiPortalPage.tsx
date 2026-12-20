import { useEffect, useRef, useState } from 'react';
import type { ClipboardEvent, FormEvent, KeyboardEvent } from 'react';
import { AIWIFI_PATH, PRICING_PATH, PRIVACY_PATH, isAiWifiHost } from '@/lib/corpSiteRoutes';
import {
  openBigSearchBillingPortal,
  signInWithBigSearchGoogle,
  signOutBigSearch,
} from '@/lib/aiwifiGoogleAuth';
import '@/styles/index.css';

type PortalStep = 'loading' | 'connect' | 'verify' | 'connected' | 'logout_confirm' | 'signed_out';

const CODE_LENGTH = 6;
const SESSION_STORAGE_KEY = 'aiwifi.session.v1';
const PENDING_STORAGE_KEY = 'aiwifi.pending.v1';
const APP_BASE_URL = 'https://www.satexasai.com';
const CORP_PRIVACY_URL = 'https://www.theaiwebcompany.com/privacy';
const CORP_PRICING_URL = 'https://www.theaiwebcompany.com/pricing';
const DEFAULT_WIFI_API_URL = 'https://us-central1-satexasai.cloudfunctions.net/wifiPortalApi';
const WIFI_API_URL =
  (import.meta.env.VITE_AIWIFI_API_URL as string | undefined)?.trim() || DEFAULT_WIFI_API_URL;

const ERROR_COPY: Record<string, string> = {
  invalid_input: 'Please check your name and email and try again.',
  invalid_name: 'Please enter your name.',
  rate_limited: 'Too many requests right now. Please wait a bit and try again.',
  mail_failed: 'We could not send the verification email right now. Please try again shortly.',
  pending_not_found: 'This verification session has expired. Please start again.',
  already_verified: 'That code has already been used. Start again if you need a new session.',
  code_expired: 'Your verification code expired. Tap Connect again to get a fresh code.',
  too_many_attempts: 'Too many incorrect codes. Tap Connect again to request a new code.',
  resend_limit_reached: 'Maximum resends reached for this code. Please start again.',
  resend_cooldown: 'Please wait a moment before requesting another code.',
  google_email_unverified: 'Your Google account email must be verified to connect.',
  invalid_google_token: 'Google sign-in could not be verified. Please try again.',
  google_auth_unavailable: 'Google sign-in is temporarily unavailable. Please use your name and email.',
  server_error: 'Ai-WiFi is temporarily unavailable. Please try again in a moment.',
};

const PLAN_LABELS: Record<string, string> = {
  free: 'Free plan',
  plus: 'Plus plan',
  pro: 'Pro plan',
  phone: 'Phone plan',
  seller: 'Seller plan',
  studio: 'Studio plan',
  business: 'Business plan',
  business_500: 'Business plan',
  agency: 'Agency plan',
  agency_pro: 'Agency Pro plan',
};

function formatPlanLabel(plan: string | null | undefined): string {
  const key = (plan || 'free').trim().toLowerCase();
  if (!key) return 'Free plan';
  if (PLAN_LABELS[key]) return PLAN_LABELS[key]!;
  return `${key.replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} plan`;
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function portalBasePath(): string {
  return isAiWifiHost() ? '/' : AIWIFI_PATH;
}

function readRouterParams(): { clientMac?: string; site?: string } {
  const params = new URLSearchParams(window.location.search);
  const mac = params.get('client_mac') || params.get('clientmac') || params.get('mac') || undefined;
  const site = params.get('site') || undefined;
  return {
    ...(mac ? { clientMac: mac.trim() } : {}),
    ...(site ? { site: site.trim() } : {}),
  };
}

function loadStored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveStored(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z"
      />
      <path
        fill="#FBBC05"
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.997 8.997 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z"
      />
    </svg>
  );
}

function AiwebFooterLogo() {
  return (
    <div className="inline-flex items-center gap-1.5 text-[#0a1c40]" aria-label="aiweb">
      <svg width="26" height="19" viewBox="-5 -89 488 488" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round">
          <path d="M462.5 195.891C462.5 285.391 350.006 288.756 350.006 288.756H122.731C122.731 288.756 22.5 288.756 15 198.391C15.0006 150.814 54.2257 101.256 112.25 112.103C117.526 113.089 122.994 109.245 124.316 104.044C131.563 75.5535 163.798 21.4715 223.929 15.1737C325.539 11.0751 347.053 80.6167 353.017 106.125C354.093 110.727 358.799 113.121 363.438 112.212C390.185 106.972 456.776 110.915 462.5 195.891Z" />
          <path d="M21.999 225.552C21.999 225.552 103.5 184.046 242.499 184.025C381.498 184.004 455.994 222.623 455.994 222.623" />
          <path d="M238.5 30C250.465 30 264.886 39.4759 277.202 62.8506C289.155 85.5366 297 117.915 297 154.5C297 191.085 289.155 223.463 277.202 246.149C264.886 269.524 250.465 279 238.5 279C226.535 279 212.114 269.524 199.798 246.149C187.845 223.463 180 191.085 180 154.5C180 117.915 187.845 85.5366 199.798 62.8506C212.114 39.4759 226.535 30 238.5 30Z" />
        </g>
      </svg>
      <span className="text-[19px] font-bold tracking-tight lowercase leading-none">aiweb</span>
    </div>
  );
}

async function callWifiApi<T>(payload: Record<string, unknown>): Promise<T> {
  const res = await fetch(WIFI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const err = new Error(String(data.error || 'server_error')) as Error & {
      code?: string;
      attemptsRemaining?: number;
      retryAfterSeconds?: number;
    };
    err.code = String(data.error || 'server_error');
    if (typeof data.attemptsRemaining === 'number') err.attemptsRemaining = data.attemptsRemaining;
    if (typeof data.retryAfterSeconds === 'number') err.retryAfterSeconds = data.retryAfterSeconds;
    throw err;
  }
  return data as T;
}

export default function WifiPortalPage({ initialMode = 'login' }: { initialMode?: 'login' | 'logout' }) {
  const [step, setStep] = useState<PortalStep>('loading');
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [billingBusy, setBillingBusy] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [maskedEmail, setMaskedEmail] = useState('');
  const [connectError, setConnectError] = useState<string | null>(null);
  const [showTermsNote, setShowTermsNote] = useState(false);

  const [pendingId, setPendingId] = useState<string | null>(null);
  const [digits, setDigits] = useState<string[]>(() => Array(CODE_LENGTH).fill(''));
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [graceSeconds, setGraceSeconds] = useState(0);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendsRemaining, setResendsRemaining] = useState<number | null>(null);
  const [resendNotice, setResendNotice] = useState<string | null>(null);

  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [handoffToken, setHandoffToken] = useState<string | null>(null);
  const [connectedEmail, setConnectedEmail] = useState<string>('');
  const [isNewUser, setIsNewUser] = useState(false);
  const [accountPlan, setAccountPlan] = useState<string>('free');
  const [hasStripeCustomer, setHasStripeCustomer] = useState(false);
  const [browserNotice, setBrowserNotice] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const routerParamsRef = useRef(readRouterParams());
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const prevColorScheme = root.style.colorScheme;
    const prevHtmlBg = root.style.backgroundColor;
    const prevBodyBg = body.style.backgroundColor;
    const prevBodyColor = body.style.color;
    const hadDark = root.classList.contains('dark');
    const prevTheme = root.dataset.landingTheme;

    root.classList.remove('dark');
    delete root.dataset.landingTheme;
    root.style.colorScheme = 'light';
    root.style.backgroundColor = '#ffffff';
    body.style.backgroundColor = '#ffffff';
    body.style.color = '#0a1c40';

    return () => {
      if (hadDark) root.classList.add('dark');
      if (prevTheme !== undefined) root.dataset.landingTheme = prevTheme;
      root.style.colorScheme = prevColorScheme;
      root.style.backgroundColor = prevHtmlBg;
      body.style.backgroundColor = prevBodyBg;
      body.style.color = prevBodyColor;
    };
  }, []);

  useEffect(() => {
    const previous = document.title;
    const isLogoutView =
      step === 'logout_confirm' ||
      step === 'signed_out' ||
      (step === 'loading' && initialMode === 'logout');
    document.title = isLogoutView ? 'Ai-WiFi — Sign out' : 'Ai-WiFi — Sign in';
    return () => {
      document.title = previous;
    };
  }, [initialMode, step]);

  // Restore active session or ?pending= link on load.
  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const storedSession = loadStored(SESSION_STORAGE_KEY);
      if (initialMode === 'logout') {
        if (storedSession) {
          try {
            const status = await callWifiApi<{
              connected: boolean;
              email?: string;
              name?: string;
              plan?: string;
              hasStripeCustomer?: boolean;
            }>({
              action: 'status',
              sessionToken: storedSession,
            });
            if (!cancelled && status.connected) {
              setSessionToken(storedSession);
              setConnectedEmail(status.email || '');
              setAccountPlan(status.plan || 'free');
              setHasStripeCustomer(Boolean(status.hasStripeCustomer));
              setStep('logout_confirm');
              return;
            }
          } catch {
            /* fall through */
          }
          saveStored(SESSION_STORAGE_KEY, null);
        }
        if (!cancelled) setStep('signed_out');
        return;
      }

      if (storedSession) {
        try {
          const status = await callWifiApi<{
            connected: boolean;
            email?: string;
            name?: string;
            plan?: string;
            hasStripeCustomer?: boolean;
          }>({
            action: 'status',
            sessionToken: storedSession,
          });
          if (!cancelled && status.connected) {
            setSessionToken(storedSession);
            setConnectedEmail(status.email || '');
            setAccountPlan(status.plan || 'free');
            setHasStripeCustomer(Boolean(status.hasStripeCustomer));
            setStep('connected');
            return;
          }
        } catch {
          /* fall through */
        }
        saveStored(SESSION_STORAGE_KEY, null);
      }

      const params = new URLSearchParams(window.location.search);
      const resumePending = params.get('pending') || loadStored(PENDING_STORAGE_KEY);
      if (resumePending) {
        try {
          const info = await callWifiApi<{
            status: string;
            maskedEmail: string;
            graceRemainingSeconds: number;
            resendCooldownSeconds: number;
            resendsRemaining: number;
            expired: boolean;
          }>({ action: 'pending_status', pendingId: resumePending });
          if (!cancelled && info.status === 'pending' && !info.expired) {
            setPendingId(resumePending);
            saveStored(PENDING_STORAGE_KEY, resumePending);
            setMaskedEmail(info.maskedEmail);
            setGraceSeconds(info.graceRemainingSeconds);
            setResendCooldown(info.resendCooldownSeconds);
            setResendsRemaining(info.resendsRemaining);
            setStep('verify');
            return;
          }
        } catch {
          /* fall through */
        }
        saveStored(PENDING_STORAGE_KEY, null);
      }

      if (!cancelled) setStep('connect');
    })();

    return () => {
      cancelled = true;
    };
  }, [initialMode]);

  const graceActive = step === 'verify' && graceSeconds > 0;
  useEffect(() => {
    if (!graceActive) return;
    const id = window.setInterval(() => {
      setGraceSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [graceActive]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const id = window.setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [resendCooldown]);

  useEffect(() => {
    if (step === 'verify') {
      inputRefs.current[0]?.focus();
    }
  }, [step]);

  async function handleConnectSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedName) {
      setConnectError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setConnectError('Please enter a valid email address.');
      return;
    }
    setConnectError(null);
    setBusy(true);
    try {
      const data = await callWifiApi<{
        pendingId: string;
        maskedEmail: string;
        graceSeconds: number;
        resendCooldownSeconds: number;
      }>({
        action: 'connect',
        name: trimmedName,
        email: trimmedEmail,
        ...routerParamsRef.current,
      });
      setPendingId(data.pendingId);
      saveStored(PENDING_STORAGE_KEY, data.pendingId);
      setMaskedEmail(data.maskedEmail);
      setGraceSeconds(data.graceSeconds);
      setResendCooldown(data.resendCooldownSeconds);
      setResendsRemaining(3);
      setDigits(Array(CODE_LENGTH).fill(''));
      setVerifyError(null);
      setResendNotice(null);
      setStep('verify');
    } catch (err) {
      const code = (err as { code?: string }).code || 'server_error';
      setConnectError(ERROR_COPY[code] || ERROR_COPY.server_error!);
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogleConnect() {
    if (busy || googleBusy) return;
    setConnectError(null);
    setBusy(true);
    setGoogleBusy(true);
    try {
      const { idToken } = await signInWithBigSearchGoogle();
      const data = await callWifiApi<{
        sessionToken: string;
        handoffToken: string;
        email: string;
        name: string;
        isNewUser: boolean;
        plan?: string;
        hasStripeCustomer?: boolean;
      }>({
        action: 'google',
        idToken,
        ...routerParamsRef.current,
      });
      saveStored(PENDING_STORAGE_KEY, null);
      saveStored(SESSION_STORAGE_KEY, data.sessionToken);
      setPendingId(null);
      setSessionToken(data.sessionToken);
      setHandoffToken(data.handoffToken);
      setConnectedEmail(data.email);
      setIsNewUser(Boolean(data.isNewUser));
      setAccountPlan(data.plan || 'free');
      setHasStripeCustomer(Boolean(data.hasStripeCustomer));
      setBrowserNotice(false);
      const params = new URLSearchParams(window.location.search);
      if (params.has('pending')) {
        params.delete('pending');
        const nextSearch = params.toString();
        window.history.replaceState({}, '', `${portalBasePath()}${nextSearch ? `?${nextSearch}` : ''}`);
      }
      setStep('connected');
    } catch (err) {
      const code = (err as { code?: string }).code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment' ||
        code === 'auth/unauthorized-domain'
      ) {
        setConnectError(
          'Google sign-in could not open here. Use your name and email above, or open this page in Safari or Chrome.',
        );
        return;
      }
      setConnectError(
        ERROR_COPY[code] || 'Google sign-in failed. Please try again or use your name and email above.',
      );
    } finally {
      setGoogleBusy(false);
      setBusy(false);
    }
  }

  function applyPastedDigits(raw: string, startIndex: number) {
    const onlyDigits = raw.replace(/\D/g, '').slice(0, CODE_LENGTH);
    if (!onlyDigits) return;
    const start = onlyDigits.length === CODE_LENGTH ? 0 : startIndex;
    setDigits((prev) => {
      const next = prev.slice();
      for (let i = 0; i < onlyDigits.length && start + i < CODE_LENGTH; i += 1) {
        next[start + i] = onlyDigits[i]!;
      }
      return next;
    });
    const focusIdx = Math.min(start + onlyDigits.length, CODE_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
    setVerifyError(null);
  }

  function handleDigitChange(index: number, raw: string) {
    const cleaned = raw.replace(/\D/g, '');
    setVerifyError(null);
    if (!cleaned) {
      setDigits((prev) => {
        const next = prev.slice();
        next[index] = '';
        return next;
      });
      return;
    }
    if (cleaned.length > 1) {
      applyPastedDigits(cleaned, index);
      return;
    }
    setDigits((prev) => {
      const next = prev.slice();
      next[index] = cleaned;
      return next;
    });
    if (index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleDigitKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        setDigits((prev) => {
          const next = prev.slice();
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setDigits((prev) => {
          const next = prev.slice();
          next[index - 1] = '';
          return next;
        });
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleDigitPaste(index: number, e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    applyPastedDigits(e.clipboardData.getData('text'), index);
  }

  async function handleVerifySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !pendingId) return;
    const code = digits.join('');
    if (code.length < CODE_LENGTH) {
      setVerifyError('Enter all 6 digits from your email.');
      return;
    }
    setVerifyError(null);
    setBusy(true);
    try {
      const data = await callWifiApi<{
        sessionToken: string;
        handoffToken: string;
        email: string;
        name: string;
        isNewUser: boolean;
        plan?: string;
        hasStripeCustomer?: boolean;
      }>({
        action: 'verify',
        pendingId,
        code,
      });
      saveStored(PENDING_STORAGE_KEY, null);
      saveStored(SESSION_STORAGE_KEY, data.sessionToken);
      setPendingId(null);
      setSessionToken(data.sessionToken);
      setHandoffToken(data.handoffToken);
      setConnectedEmail(data.email);
      setIsNewUser(Boolean(data.isNewUser));
      setAccountPlan(data.plan || 'free');
      setHasStripeCustomer(Boolean(data.hasStripeCustomer));
      setBrowserNotice(false);
      // Clean any ?pending= query parameter from the URL.
      const params = new URLSearchParams(window.location.search);
      if (params.has('pending')) {
        params.delete('pending');
        const nextSearch = params.toString();
        window.history.replaceState({}, '', `${portalBasePath()}${nextSearch ? `?${nextSearch}` : ''}`);
      }
      setStep('connected');
    } catch (err) {
      const e2 = err as { code?: string; attemptsRemaining?: number };
      if (e2.code === 'invalid_code') {
        const left = typeof e2.attemptsRemaining === 'number' ? ` (${e2.attemptsRemaining} left)` : '';
        setVerifyError(`Incorrect code. Please try again${left}.`);
      } else {
        setVerifyError(ERROR_COPY[e2.code || 'server_error'] || ERROR_COPY.server_error!);
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    if (busy || resendCooldown > 0 || !pendingId) return;
    setBusy(true);
    setVerifyError(null);
    setResendNotice(null);
    try {
      const data = await callWifiApi<{ resendCooldownSeconds: number; resendsRemaining: number }>({
        action: 'resend',
        pendingId,
      });
      setResendCooldown(data.resendCooldownSeconds);
      setResendsRemaining(data.resendsRemaining);
      setResendNotice(`A new code was sent to ${maskedEmail || 'your inbox'}.`);
      setDigits(Array(CODE_LENGTH).fill(''));
      inputRefs.current[0]?.focus();
    } catch (err) {
      const e2 = err as { code?: string; retryAfterSeconds?: number };
      if (e2.code === 'resend_cooldown' && typeof e2.retryAfterSeconds === 'number') {
        setResendCooldown(e2.retryAfterSeconds);
      }
      setVerifyError(ERROR_COPY[e2.code || 'server_error'] || ERROR_COPY.server_error!);
    } finally {
      setBusy(false);
    }
  }

  function handleChangeEmail() {
    saveStored(PENDING_STORAGE_KEY, null);
    setPendingId(null);
    setDigits(Array(CODE_LENGTH).fill(''));
    setVerifyError(null);
    setResendNotice(null);
    setStep('connect');
  }

  async function handleLogout() {
    if (busy) return;
    setBusy(true);
    setLogoutError(null);
    try {
      await callWifiApi({
        action: 'logout',
        ...(sessionToken ? { sessionToken } : {}),
        ...routerParamsRef.current,
      });
    } catch {
      setLogoutError('Could not reach the server to revoke the session. Local sign-out completed.');
    } finally {
      saveStored(SESSION_STORAGE_KEY, null);
      saveStored(PENDING_STORAGE_KEY, null);
      setSessionToken(null);
      setHandoffToken(null);
      setPendingId(null);
      setConnectedEmail('');
      setAccountPlan('free');
      setHasStripeCustomer(false);
      await signOutBigSearch();
      setBusy(false);
      setStep('signed_out');
      const logoutPath = isAiWifiHost() ? '/logout' : `${AIWIFI_PATH}/logout`;
      if (window.location.pathname !== logoutPath) {
        window.history.replaceState({}, '', logoutPath);
      }
    }
  }

  function handleSignBackIn() {
    setLogoutError(null);
    setConnectError(null);
    setStep('connect');
    window.history.replaceState({}, '', portalBasePath());
  }

  const openAppHref = handoffToken
    ? `${APP_BASE_URL}/?wifi_handoff=${encodeURIComponent(handoffToken)}`
    : `${APP_BASE_URL}/`;
  const privacyHref = isAiWifiHost() ? CORP_PRIVACY_URL : PRIVACY_PATH;
  const pricingHref = isAiWifiHost() ? CORP_PRICING_URL : PRICING_PATH;
  const planLabel = formatPlanLabel(accountPlan);
  const isPaidPlan = (accountPlan || 'free').trim().toLowerCase() !== 'free';

  async function handleManagePlan() {
    if (billingBusy) return;
    if (hasStripeCustomer) {
      setBillingBusy(true);
      try {
        const portalUrl = await openBigSearchBillingPortal(window.location.href);
        if (portalUrl) {
          window.location.assign(portalUrl);
          return;
        }
      } finally {
        setBillingBusy(false);
      }
    }
    window.open(pricingHref, '_blank', 'noopener,noreferrer');
  }

  return (
    <main
      aria-label="Ai-WiFi"
      className="flex min-h-[100dvh] w-full flex-col items-center justify-between px-6 py-10 sm:py-12"
      style={{
        backgroundColor: '#ffffff',
        color: '#0a1c40',
        fontFamily: 'Outfit, ui-sans-serif, system-ui, sans-serif',
      }}
    >
      <div className="my-auto flex w-full max-w-[800px] flex-col items-center">
        {/* Shared hero illustration */}
        <div className="flex h-[460px] w-full items-center justify-center">
          <img
            src="/brand/aiwifi-hero.png?v=2"
            alt="Smiling user connecting with Ai-WiFi"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Step body */}
        <div className="mt-6 flex w-full max-w-[400px] flex-col">
          {step === 'loading' && (
            <div className="flex flex-1 flex-col items-center justify-center py-10 text-[14px] text-[#64748b]">
              Checking connection…
            </div>
          )}

          {step === 'connect' && (
            <form onSubmit={handleConnectSubmit} noValidate className="flex flex-col gap-3">
              <label className="sr-only" htmlFor="aiwifi-name">
                Name
              </label>
              <input
                id="aiwifi-name"
                type="text"
                autoComplete="name"
                placeholder="Name"
                maxLength={80}
                disabled={busy}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (connectError) setConnectError(null);
                }}
                className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-[15px] outline-none transition focus:border-[#0052ff] focus:ring-2 focus:ring-[#0052ff]/20 disabled:opacity-60"
                style={{ backgroundColor: '#ffffff', color: '#0a1c40' }}
              />

              <label className="sr-only" htmlFor="aiwifi-email">
                Email
              </label>
              <input
                id="aiwifi-email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                maxLength={254}
                disabled={busy}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (connectError) setConnectError(null);
                }}
                className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-[15px] outline-none transition focus:border-[#0052ff] focus:ring-2 focus:ring-[#0052ff]/20 disabled:opacity-60"
                style={{ backgroundColor: '#ffffff', color: '#0a1c40' }}
              />

              <div className="my-0.5 flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-[#e2e8f0]" />
                <span className="text-[12px] font-medium text-[#94a3b8]">or</span>
                <span className="h-px flex-1 bg-[#e2e8f0]" />
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={() => void handleGoogleConnect()}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#cbd5e1] py-3 text-[15px] font-semibold text-[#0a1c40] transition hover:bg-[#f8fafc] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                style={{ backgroundColor: '#ffffff' }}
              >
                <GoogleMark />
                {googleBusy ? 'Connecting with Google…' : 'Continue with Google'}
              </button>

              {connectError && (
                <p role="alert" className="text-center text-[13px] font-medium text-[#dc2626]">
                  {connectError}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="mt-1 w-full rounded-xl py-3.5 text-[16px] font-semibold text-white transition hover:brightness-95 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                style={{ backgroundColor: '#0052ff' }}
              >
                {busy && !googleBusy ? 'Connecting…' : 'Connect'}
              </button>

              <p className="mt-2.5 text-center text-[12px] leading-5 text-[#475569]">
                By selecting Connect, you agree to the{' '}
                <button
                  type="button"
                  onClick={() => setShowTermsNote((v) => !v)}
                  className="underline decoration-[#94a3b8] underline-offset-2 hover:text-[#0052ff]"
                >
                  Terms of Use
                </button>
                .
              </p>

              <p className="text-center text-[12px]">
                <a
                  href={privacyHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#0052ff] underline underline-offset-2"
                >
                  Privacy Policy
                </a>
              </p>

              {showTermsNote && (
                <p
                  className="mt-1 rounded-xl border border-[#dbe4f0] px-3 py-2 text-center text-[11px] leading-4 text-[#475569]"
                  style={{ backgroundColor: '#f8fafc' }}
                >
                  Ai-WiFi provides temporary internet access to verify your email address. After
                  verification, you agree to use the network lawfully and responsibly.
                </p>
              )}
            </form>
          )}

          {step === 'verify' && (
            <form onSubmit={handleVerifySubmit} noValidate className="flex flex-col items-center">
              <h2 className="text-center text-[25px] font-bold tracking-tight text-[#0a1c40]">
                Verify your email
              </h2>
              <p className="mt-1.5 text-center text-[13px] text-[#475569]">
                Enter the 6-digit code we emailed{maskedEmail ? ` to ${maskedEmail}` : ' you'}.
              </p>

              <div className="mt-5 grid w-full grid-cols-6 gap-2">
                {digits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    disabled={busy}
                    autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                    aria-label={`Verification digit ${idx + 1} of ${CODE_LENGTH}`}
                    value={digit}
                    onChange={(e) => handleDigitChange(idx, e.target.value)}
                    onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                    onPaste={(e) => handleDigitPaste(idx, e)}
                    className="h-12 w-full rounded-xl border border-[#cbd5e1] text-center text-[20px] font-semibold outline-none transition focus:border-[#0052ff] focus:ring-2 focus:ring-[#0052ff]/20 disabled:opacity-60"
                    style={{ backgroundColor: '#ffffff', color: '#0a1c40' }}
                  />
                ))}
              </div>

              {verifyError && (
                <p role="alert" className="mt-3 text-center text-[13px] font-medium text-[#dc2626]">
                  {verifyError}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="mt-5 w-full rounded-xl py-3.5 text-[16px] font-semibold text-white transition hover:brightness-95 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                style={{ backgroundColor: '#0052ff' }}
              >
                {busy ? 'Verifying…' : 'Verify'}
              </button>

              <div className="mt-4 flex items-center gap-4 text-[13px]">
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={busy || resendCooldown > 0 || resendsRemaining === 0}
                  className="font-medium text-[#0052ff] underline underline-offset-2 disabled:cursor-not-allowed disabled:text-[#94a3b8] disabled:no-underline"
                >
                  {resendCooldown > 0
                    ? `Resend code (${resendCooldown}s)`
                    : resendsRemaining === 0
                      ? 'Resend limit reached'
                      : 'Resend code'}
                </button>
                <span className="text-[#cbd5e1]">|</span>
                <button
                  type="button"
                  onClick={handleChangeEmail}
                  disabled={busy}
                  className="text-[#475569] underline underline-offset-2 hover:text-[#0a1c40]"
                >
                  Change email
                </button>
              </div>

              {resendNotice && (
                <p className="mt-2.5 text-center text-[12px] font-medium text-[#0f766e]">
                  {resendNotice}
                </p>
              )}

              {graceSeconds > 0 && (
                <p
                  className="mt-4 w-full rounded-xl border border-[#dbe4f0] px-3 py-2 text-center text-[11px] leading-4 text-[#475569]"
                  style={{ backgroundColor: '#f8fafc' }}
                >
                  Temporary internet is active ({formatTimer(graceSeconds)} remaining) so you can
                  open your inbox on this device.
                </p>
              )}
            </form>
          )}

          {step === 'connected' && (
            <div className="flex flex-col items-center">
              <h2 className="text-center text-[26px] font-bold tracking-tight text-[#0a1c40]">
                You’re connected
              </h2>
              {connectedEmail && (
                <p className="mt-1.5 text-center text-[13px] text-[#475569]">
                  {isNewUser ? 'Account created for ' : 'Signed in as '}
                  <span className="font-medium text-[#0a1c40]">{connectedEmail}</span>
                </p>
              )}

              <p className="mt-1 text-center text-[12px] font-medium text-[#64748b]">
                {planLabel}
              </p>

              <a
                href={openAppHref}
                onClick={() => {
                  // Single-use token will be consumed on navigation.
                  setHandoffToken(null);
                }}
                className="mt-6 flex w-full items-center justify-center rounded-xl py-3.5 text-[16px] font-semibold text-white transition hover:brightness-95 active:scale-[0.99]"
                style={{ backgroundColor: '#0052ff' }}
              >
                Open AIWEB App
              </a>

              <button
                type="button"
                onClick={() => setBrowserNotice(true)}
                className="mt-3 flex w-full items-center justify-center rounded-xl border-2 border-[#0052ff] py-2.5 text-[16px] font-semibold text-[#0052ff] transition hover:bg-[#eff5ff] active:scale-[0.99]"
                style={{ backgroundColor: '#ffffff' }}
              >
                Get AIWEB Browser
              </button>

              <p className="mt-2 text-center text-[13px] text-[#475569]">Desktop download</p>

              {browserNotice && (
                <p
                  className="mt-3 w-full rounded-xl border border-[#dbe4f0] px-3 py-2.5 text-center text-[12px] leading-4 text-[#475569]"
                  style={{ backgroundColor: '#f8fafc' }}
                >
                  Download AIWEB Browser on desktop and sign in with{' '}
                  <span className="font-medium text-[#0a1c40]">
                    {connectedEmail || 'your verified email'}
                  </span>{' '}
                  — same account, no second signup needed.
                </p>
              )}

              <div className="mt-6 flex items-center gap-4 text-[13px]">
                <button
                  type="button"
                  disabled={busy || billingBusy}
                  onClick={() => void handleManagePlan()}
                  className="font-medium text-[#0052ff] underline underline-offset-2 transition hover:brightness-90 disabled:opacity-50"
                >
                  {billingBusy
                    ? 'Opening billing…'
                    : hasStripeCustomer || isPaidPlan
                      ? 'Manage plan'
                      : 'View plans'}
                </button>
                <span className="text-[#cbd5e1]">|</span>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleLogout()}
                  className="font-medium text-[#64748b] underline underline-offset-2 transition hover:text-[#0a1c40] disabled:opacity-50"
                >
                  {busy ? 'Signing out…' : 'Sign out of Ai-WiFi'}
                </button>
              </div>
            </div>
          )}

          {step === 'logout_confirm' && (
            <div className="flex flex-col items-center">
              <h2 className="text-center text-[25px] font-bold tracking-tight text-[#0a1c40]">
                Sign out of Ai-WiFi?
              </h2>
              <p className="mt-2 text-center text-[14px] leading-5 text-[#475569]">
                {connectedEmail ? (
                  <>
                    You’re currently signed in as{' '}
                    <span className="font-medium text-[#0a1c40]">{connectedEmail}</span>. Signing
                    out ends Ai-WiFi access on this device.
                  </>
                ) : (
                  'Signing out ends Ai-WiFi access on this device.'
                )}
              </p>

              <button
                type="button"
                disabled={busy}
                onClick={() => void handleLogout()}
                className="mt-6 w-full rounded-xl py-3.5 text-[16px] font-semibold text-white transition hover:brightness-95 active:scale-[0.99] disabled:opacity-60"
                style={{ backgroundColor: '#0052ff' }}
              >
                {busy ? 'Signing out…' : 'Sign out'}
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  window.history.replaceState({}, '', portalBasePath());
                  setStep('connected');
                }}
                className="mt-3 w-full rounded-xl border border-[#cbd5e1] py-2.5 text-[15px] font-medium text-[#0a1c40] transition hover:bg-[#f8fafc]"
                style={{ backgroundColor: '#ffffff' }}
              >
                Stay connected
              </button>
            </div>
          )}

          {step === 'signed_out' && (
            <div className="flex flex-col items-center">
              <h2 className="text-center text-[25px] font-bold tracking-tight text-[#0a1c40]">
                You’re signed out
              </h2>
              <p className="mt-2 text-center text-[14px] leading-5 text-[#475569]">
                Ai-WiFi access on this device has ended. Your AIWEB account is still active whenever
                you sign back in.
              </p>

              {logoutError && (
                <p className="mt-3 text-center text-[12px] text-[#b45309]">{logoutError}</p>
              )}

              <button
                type="button"
                onClick={handleSignBackIn}
                className="mt-6 w-full rounded-xl py-3.5 text-[16px] font-semibold text-white transition hover:brightness-95 active:scale-[0.99]"
                style={{ backgroundColor: '#0052ff' }}
              >
                Sign back in
              </button>

              <a
                href={`${APP_BASE_URL}/`}
                className="mt-4 text-[13px] font-medium text-[#0052ff] underline underline-offset-2"
              >
                Go to AIWEB App
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Shared aiweb footer mark */}
      <footer className="mt-10 flex justify-center pt-2">
        <AiwebFooterLogo />
      </footer>
    </main>
  );
}
