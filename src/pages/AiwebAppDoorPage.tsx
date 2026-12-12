import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { HelpCircle, Smartphone, UserRound } from 'lucide-react';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import {
  AIWA_PATH,
  APP_PATH,
  BROWSER_PATH,
  HOME_PATH,
  PHONE_SITE_URL,
  SUPPORT_PATH,
} from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/aiwebAppDoor.css';

const NETWORKS = {
  'sa-tx': {
    id: 'sa-tx',
    label: 'San Antonio, TX',
    badge: 'San Antonio · AI-MAN',
    className: 'AI-MAN',
  },
} as const;

type NetworkId = keyof typeof NETWORKS;

function resolveNetwork(raw: string | null): (typeof NETWORKS)[NetworkId] | null {
  if (!raw) return null;
  const key = raw.trim().toLowerCase() as NetworkId;
  return NETWORKS[key] ?? null;
}

export function AiwebAppDoorPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const network = useMemo(() => resolveNetwork(params.get('network')), [params]);
  const onNetwork = Boolean(network);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useMarketingPageSeo({
    title: onNetwork
      ? `Sign in to AIWEB · ${network!.label}`
      : 'Sign in to AIWEB | General intelligence wherever you’re connected',
    description: onNetwork
      ? `You’re on a registered AIWEB network (${network!.label}). Sign in for web or phone — local sources are available with general intelligence.`
      : 'Sign in to AIWEB over the regular internet. Local context comes back on a registered AIWEB network. Continue on the web or with your phone.',
    canonicalPath: APP_PATH,
  });

  const continueWeb = (event?: FormEvent) => {
    event?.preventDefault();
    if (!email.trim() || !password) {
      setError('Enter your email and password to continue.');
      return;
    }
    setError('');
    const next = new URLSearchParams();
    next.set('from', 'door');
    if (network) next.set('network', network.id);
    navigate(`${AIWA_PATH}?${next.toString()}`);
  };

  return (
    <div className="aiweb-door">
      <header className="aiweb-door-top">
        <Link className="aiweb-door-brand" to={HOME_PATH} aria-label="AIWEB">
          AIWEB
        </Link>
        <div className="aiweb-door-top-actions">
          <Link className="aiweb-door-help" to={SUPPORT_PATH}>
            <HelpCircle size={16} strokeWidth={2} aria-hidden />
            Help
          </Link>
          <span className="aiweb-door-avatar" aria-hidden>
            <UserRound size={16} strokeWidth={2} />
          </span>
        </div>
      </header>

      <main className="aiweb-door-main">
        <div className="aiweb-door-card">
          <p
            className={`aiweb-door-badge${onNetwork ? ' aiweb-door-badge--live' : ' aiweb-door-badge--off'}`}
          >
            <span className="aiweb-door-badge-dot" aria-hidden />
            {onNetwork ? network!.badge : 'AI local network unavailable'}
          </p>

          <h1 className="aiweb-door-title">Sign in to AIWEB</h1>
          <p className="aiweb-door-lede">
            {onNetwork
              ? `You’re on a registered AIWEB network. Local sources for ${network!.label} are available with general intelligence.`
              : 'Use the regular internet to continue. You can sign in on the web or with your phone.'}
          </p>

          <form className="aiweb-door-form" onSubmit={continueWeb} noValidate>
            <label className="aiweb-door-field">
              <span className="aiweb-door-label">Email</span>
              <input
                className="aiweb-door-input"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="aiweb-door-field">
              <span className="aiweb-door-label">Password</span>
              <input
                className="aiweb-door-input"
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            <div className="aiweb-door-forgot-row">
              <Link className="aiweb-door-forgot" to={SUPPORT_PATH}>
                Forgot password?
              </Link>
            </div>

            {error ? <p className="aiweb-door-error">{error}</p> : null}

            <button className="aiweb-door-primary" type="submit">
              Continue on the web
            </button>
          </form>

          <div className="aiweb-door-or" role="separator" aria-label="Or">
            <span>OR</span>
          </div>

          <a className="aiweb-door-secondary" href={PHONE_SITE_URL}>
            <Smartphone size={18} strokeWidth={2} aria-hidden />
            Continue with phone
          </a>

          <p className="aiweb-door-browser-link">
            Prefer the full toolkit?{' '}
            <Link to={BROWSER_PATH}>Open AIWEB Browser</Link>
          </p>
        </div>

        <aside
          className={`aiweb-door-note${onNetwork ? ' aiweb-door-note--live' : ''}`}
          aria-live="polite"
        >
          <span className="aiweb-door-note-icon" aria-hidden />
          <div>
            <p className="aiweb-door-note-title">
              {onNetwork
                ? `Local context is available on this registered network.`
                : 'Local context comes back on a registered AIWEB network.'}
            </p>
            <p className="aiweb-door-note-body">
              {onNetwork
                ? 'You can still use general intelligence everywhere. Switch context anytime after you sign in.'
                : 'Until then, use AIWEB over the regular web or phone connection.'}
            </p>
          </div>
        </aside>
      </main>

      <footer className="aiweb-door-footer">
        AIWEB · General intelligence wherever you’re connected
      </footer>
    </div>
  );
}
