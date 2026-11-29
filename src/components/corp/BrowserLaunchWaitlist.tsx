import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  BROWSER_DOWNLOAD_LIVE,
  submitBrowserLaunchWaitlist,
} from '@/lib/browserLaunchWaitlist';
import { BROWSER_DOWNLOAD_URL } from '@/lib/corpSiteRoutes';

type WaitlistContextValue = {
  openWaitlist: (source?: string) => void;
};

const BrowserLaunchWaitlistContext = createContext<WaitlistContextValue | null>(null);

export function useBrowserLaunchWaitlist(): WaitlistContextValue {
  const ctx = useContext(BrowserLaunchWaitlistContext);
  if (!ctx) {
    throw new Error('useBrowserLaunchWaitlist requires BrowserLaunchWaitlistProvider');
  }
  return ctx;
}

/** Prefer this for Browser download / open CTAs — opens waitlist until signed release. */
export function useBrowserDownloadAction(source = 'browser-cta') {
  const { openWaitlist } = useBrowserLaunchWaitlist();

  return useCallback(
    (event?: MouseEvent<HTMLElement>) => {
      if (BROWSER_DOWNLOAD_LIVE) {
        if (event) return;
        window.location.assign(BROWSER_DOWNLOAD_URL);
        return;
      }
      event?.preventDefault();
      openWaitlist(source);
    },
    [openWaitlist, source],
  );
}

type BrowserDownloadCtaProps = {
  className: string;
  source: string;
  children: ReactNode;
};

/** Anchor that downloads when live, otherwise opens the launch waitlist modal. */
export function BrowserDownloadCta({ className, source, children }: BrowserDownloadCtaProps) {
  const onDownload = useBrowserDownloadAction(source);

  if (BROWSER_DOWNLOAD_LIVE) {
    return (
      <a
        className={className}
        href={BROWSER_DOWNLOAD_URL}
        download="AIWEB-Browser-Setup-win-x64.zip"
      >
        {children}
      </a>
    );
  }

  return (
    <a
      className={className}
      href="#browser-launch-waitlist"
      onClick={onDownload}
      aria-haspopup="dialog"
    >
      {children}
    </a>
  );
}

export function BrowserLaunchWaitlistProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState('website');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const openWaitlist = useCallback((nextSource = 'website') => {
    setSource(nextSource);
    setOpen(true);
    setStatus('idle');
    setError('');
  }, []);

  const close = useCallback(() => {
    if (status === 'loading') return;
    setOpen(false);
  }, [status]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open, close]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    setError('');
    const result = await submitBrowserLaunchWaitlist({
      email,
      source,
      page: typeof window !== 'undefined' ? window.location.pathname : '',
    });
    if (!result.ok) {
      setStatus('error');
      setError(result.error);
      return;
    }
    setStatus('done');
    setEmail('');
  };

  const modal =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div className="browser-waitlist" role="presentation" onClick={close}>
            <div
              className="browser-waitlist-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onClick={(event) => event.stopPropagation()}
            >
              <button type="button" className="browser-waitlist-close" onClick={close} aria-label="Close">
                ×
              </button>
              {status === 'done' ? (
                <div className="browser-waitlist-done">
                  <h2 id={titleId}>You’re on the list</h2>
                  <p>We’ll email you when AIWEB Browser download opens.</p>
                  <button type="button" className="browser-waitlist-submit" onClick={close}>
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <p className="browser-waitlist-eyebrow">
                    <img
                      className="browser-waitlist-eyebrow-icon"
                      src="/brand/browser/icon/aiweb-browser-mark.png"
                      alt=""
                      aria-hidden
                    />
                    <span>Browser</span>
                  </p>
                  <h2 id={titleId}>Be the first to know when we launch</h2>
                  <p className="browser-waitlist-lede">
                    Leave your email and we’ll notify you the moment download opens.
                  </p>
                  <form className="browser-waitlist-form" onSubmit={onSubmit}>
                    <label className="sr-only" htmlFor={`${titleId}-email`}>
                      Email
                    </label>
                    <input
                      ref={inputRef}
                      id={`${titleId}-email`}
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      disabled={status === 'loading'}
                    />
                    <button
                      type="submit"
                      className="browser-waitlist-submit"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? 'Saving…' : 'Notify me'}
                    </button>
                  </form>
                  {error ? <p className="browser-waitlist-error">{error}</p> : null}
                </>
              )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <BrowserLaunchWaitlistContext.Provider value={{ openWaitlist }}>
      {children}
      {modal}
    </BrowserLaunchWaitlistContext.Provider>
  );
}
