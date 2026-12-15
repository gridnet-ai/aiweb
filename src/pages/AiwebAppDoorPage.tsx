import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { HelpCircle, Wifi } from 'lucide-react';
import { useLiveNetworkInfo } from '@/hooks/useLiveNetworkInfo';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import {
  AIWA_PATH,
  APP_PATH,
  BROWSER_PATH,
  HOME_PATH,
  SUPPORT_PATH,
} from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/aiwebAppDoor.css';

const NETWORKS = {
  'sa-tx': {
    id: 'sa-tx',
    label: 'San Antonio, TX',
    badge: 'AI-MAN',
    className: 'AI-MAN' as const,
  },
} as const;

type NetworkId = keyof typeof NETWORKS;

function resolveNetwork(raw: string | null): (typeof NETWORKS)[NetworkId] | null {
  if (!raw) return null;
  const key = raw.trim().toLowerCase() as NetworkId;
  return NETWORKS[key] ?? null;
}

function GoogleMark() {
  return (
    <svg className="aiweb-door-google-mark" width="18" height="18" viewBox="0 0 18 18" aria-hidden>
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

export function AiwebAppDoorPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const network = useMemo(() => resolveNetwork(params.get('network')), [params]);
  const onNetwork = Boolean(network);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const liveNet = useLiveNetworkInfo();

  const liveRows = useMemo(() => {
    const detecting = liveNet.status === 'loading' ? 'detecting…' : 'n/a';
    const wifiRestricted =
      liveNet.ssidStatus === 'unsupported' ? 'restricted (browser)' : detecting;
    const place = [liveNet.city, liveNet.region].filter(Boolean).join(', ');

    return [
      { label: 'id', value: onNetwork ? network!.id : 'ai-pn' },
      { label: 'ssid', value: liveNet.ssid ?? wifiRestricted },
      { label: 'lan', value: liveNet.localIp ?? detecting },
      { label: 'ip', value: liveNet.ip ?? detecting },
      ...(place ? [{ label: 'geo', value: place }] : []),
      ...(liveNet.iface || liveNet.connectionType
        ? [{ label: 'link', value: [liveNet.iface, liveNet.connectionType].filter(Boolean).join(' · ') }]
        : []),
    ];
  }, [liveNet, network, onNetwork]);

  useMarketingPageSeo({
    title: onNetwork
      ? `Sign in to AIWEB · ${network!.label}`
      : 'Sign in to AIWEB | AI-PN public network',
    description: onNetwork
      ? `You’re on a registered AIWEB ${network!.className} network (${network!.label}). Sign in for web or phone — local sources are available with general intelligence.`
      : 'Sign in to AIWEB over AI-PN — public internet access such as coworking Wi‑Fi or a phone connection. Local AIWEB networks (AI-LAN, AI-MAN, AI-WAN) add place-based context when you’re on them.',
    canonicalPath: APP_PATH,
  });

  const goToApp = (via: 'password' | 'google') => {
    const next = new URLSearchParams();
    next.set('from', 'door');
    next.set('via', via);
    if (network) next.set('network', network.id);
    navigate(`${AIWA_PATH}?${next.toString()}`);
  };

  const continueWeb = (event?: FormEvent) => {
    event?.preventDefault();
    if (!email.trim() || !password) {
      setError('Enter your email and password to continue.');
      return;
    }
    setError('');
    goToApp('password');
  };

  const continueGoogle = () => {
    setError('');
    goToApp('google');
  };

  return (
    <div className="aiweb-door">
      <header className="aiweb-door-top">
        <Link className="aiweb-door-brand" to={HOME_PATH} aria-label="AIWEB">
          <img
            className="aiweb-door-brand-logo"
            src="/brand/mail/aiweb-nav-logo-white.png"
            alt=""
            width={88}
            height={22}
          />
        </Link>
        <div className="aiweb-door-top-actions">
          <Link className="aiweb-door-help" to={SUPPORT_PATH}>
            <HelpCircle size={16} strokeWidth={2} aria-hidden />
            Help
          </Link>
        </div>
      </header>

      <main className="aiweb-door-main">
        <div className="aiweb-door-card">
          <p
            className={`aiweb-door-badge${onNetwork ? ' aiweb-door-badge--live' : ' aiweb-door-badge--pn'}`}
          >
            <Wifi className="aiweb-door-badge-wifi" size={11} strokeWidth={2.5} aria-hidden />
            {onNetwork ? network!.badge : 'AI-PN'}
          </p>

          <h1 className="aiweb-door-title">Sign in to AIWEB</h1>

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

          <button className="aiweb-door-secondary" type="button" onClick={continueGoogle}>
            <GoogleMark />
            Continue with Google
          </button>

          <p className="aiweb-door-browser-link">
            Prefer the full toolkit?{' '}
            <Link to={BROWSER_PATH}>Open AIWEB Browser</Link>
          </p>
        </div>

        <aside
          className={`aiweb-door-note${onNetwork ? ' aiweb-door-note--live' : ''}`}
          aria-live="polite"
          aria-label="Live network information"
        >
          <p className="aiweb-door-note-title">
            {onNetwork ? `${network!.label} · ${network!.className}` : 'AI-PN · Public Network'}
          </p>
          <dl className="aiweb-door-net-live">
            {liveRows.map((row) => (
              <div key={row.label} className="aiweb-door-net-live-row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </main>
    </div>
  );
}
