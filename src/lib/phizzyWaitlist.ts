/** Same-origin corp API (`functions` on aiweb-7e40e). Local Vite proxies to `api/dev-server.mjs`. */
export const PHIZZY_WAITLIST_URL = '/api/phizzy-waitlist';

export type PhizzyWaitlistPayload = {
  email: string;
  source?: string;
  page?: string;
};

export async function submitPhizzyWaitlist(
  payload: PhizzyWaitlistPayload,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const email = payload.email.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Enter a valid email.' };
  }

  try {
    const res = await fetch(PHIZZY_WAITLIST_URL, {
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
