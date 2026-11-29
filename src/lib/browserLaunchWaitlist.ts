/**
 * Until the Windows installer ships with a signing certificate, Browser
 * download / open CTAs collect launch-notify signups instead of serving the zip.
 * Flip to true when the signed build is public.
 */
export const BROWSER_DOWNLOAD_LIVE = false;

/** Same-origin corp API (`functions` on aiweb-7e40e). Local Vite proxies to `api/dev-server.mjs`. */
export const BROWSER_LAUNCH_WAITLIST_URL = '/api/browser-launch-waitlist';

export type BrowserLaunchWaitlistPayload = {
  email: string;
  source?: string;
  page?: string;
};

export async function submitBrowserLaunchWaitlist(
  payload: BrowserLaunchWaitlistPayload,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const email = payload.email.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Enter a valid email.' };
  }

  try {
    const res = await fetch(BROWSER_LAUNCH_WAITLIST_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        source: payload.source ?? 'website',
        page: payload.page ?? (typeof window !== 'undefined' ? window.location.pathname : ''),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      return { ok: false, error: data.error || 'Something went wrong. Try again.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error. Try again.' };
  }
}
