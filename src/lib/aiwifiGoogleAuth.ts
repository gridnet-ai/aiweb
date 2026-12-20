import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { GoogleAuthProvider, getAuth, signInWithPopup, signOut } from 'firebase/auth';
import { getFunctions, httpsCallable } from 'firebase/functions';

/**
 * Shared Big Search (`bigsearch-fd03f`) public web config — same identity & Stripe
 * billing plane as Big Search, AIWEB OS/Publisher, and AIWEB Phone.
 * Leaves this repo's default Firebase app (`aiweb-7e40e`) strictly Hosting + Analytics only.
 */
const BIGSEARCH_CONFIG = {
  apiKey:
    (import.meta.env.VITE_BIGSEARCH_FIREBASE_API_KEY as string | undefined)?.trim() ||
    'AIzaSyAAqmniay4oWgBlXh-YnWRjR1xOfvWOAuI',
  authDomain:
    (import.meta.env.VITE_BIGSEARCH_FIREBASE_AUTH_DOMAIN as string | undefined)?.trim() ||
    'bigsearch-fd03f.firebaseapp.com',
  projectId:
    (import.meta.env.VITE_BIGSEARCH_FIREBASE_PROJECT_ID as string | undefined)?.trim() ||
    'bigsearch-fd03f',
  storageBucket:
    (import.meta.env.VITE_BIGSEARCH_FIREBASE_STORAGE_BUCKET as string | undefined)?.trim() ||
    'bigsearch-fd03f.firebasestorage.app',
  messagingSenderId: '726767262072',
  appId:
    (import.meta.env.VITE_BIGSEARCH_FIREBASE_APP_ID as string | undefined)?.trim() ||
    '1:726767262072:web:9dd2797dfe45d524a6108d',
};

const APP_NAME = 'bigsearch-aiwifi';

function getBigSearchApp(): FirebaseApp {
  const existing = getApps().find((a) => a.name === APP_NAME);
  if (existing) return existing;
  try {
    return initializeApp(BIGSEARCH_CONFIG, APP_NAME);
  } catch {
    return getApp(APP_NAME);
  }
}

export async function signInWithBigSearchGoogle(): Promise<{
  idToken: string;
  email: string;
  displayName: string;
}> {
  const auth = getAuth(getBigSearchApp());
  const provider = new GoogleAuthProvider();
  provider.addScope('profile');
  provider.addScope('email');
  provider.setCustomParameters({ prompt: 'select_account' });

  const cred = await signInWithPopup(auth, provider);
  const idToken = await cred.user.getIdToken(true);
  return {
    idToken,
    email: cred.user.email || '',
    displayName: cred.user.displayName || '',
  };
}

export async function openBigSearchBillingPortal(returnUrl: string): Promise<string | null> {
  const existing = getApps().find((a) => a.name === APP_NAME);
  if (!existing) return null;
  const auth = getAuth(existing);
  if (!auth.currentUser) return null;
  try {
    const fn = httpsCallable<{ returnUrl: string }, { url?: string }>(
      getFunctions(existing, 'us-central1'),
      'createBillingPortalSession',
    );
    const res = await fn({ returnUrl });
    const url = res.data?.url;
    return typeof url === 'string' && url.trim() ? url.trim() : null;
  } catch {
    return null;
  }
}

export async function signOutBigSearch(): Promise<void> {
  const existing = getApps().find((a) => a.name === APP_NAME);
  if (!existing) return;
  try {
    await signOut(getAuth(existing));
  } catch {
    /* ignore */
  }
}
