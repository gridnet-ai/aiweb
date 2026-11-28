import { HarnessControlDemo } from '@/components/corp/HarnessControlDemo';
import { HarnessMark } from '@/components/corp/HarnessMark';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { BROWSER_PATH, HARNESS_PATH } from '@/lib/corpSiteRoutes';
import { Link } from 'react-router-dom';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/pitchdeck/prosper.css';

const HARNESS_MODES = [
  {
    id: 'general',
    label: 'General',
    detail: 'Open web + live ground truth',
    icon: 'globe',
  },
  {
    id: 'legal',
    label: 'Legal',
    detail: 'Case records, citations, reviewed treatment',
    icon: 'scale',
  },
  {
    id: 'medical',
    label: 'Medical',
    detail: 'Clinical sources only when verified (pilot)',
    icon: 'cross',
  },
  {
    id: 'jobs',
    label: 'Jobs',
    detail: 'Search roles, career counsel, resume and apply prep',
    icon: 'briefcase',
  },
  {
    id: 'location',
    label: 'Location',
    detail: 'Near me or a curated place with local coverage',
    icon: 'pin',
  },
] as const;

function ModeIcon({ kind }: { kind: (typeof HARNESS_MODES)[number]['icon'] }) {
  return (
    <svg className="harness-mkt-mode-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
      {kind === 'globe' ? (
        <>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M4 12h16M12 4c2.5 2.4 3.8 5.2 3.8 8S14.5 17.6 12 20c-2.5-2.4-3.8-5.2-3.8-8S9.5 6.4 12 4Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </>
      ) : null}
      {kind === 'scale' ? (
        <path
          d="M12 3v18M7 7h10M7 7l-3 7h6L7 7Zm10 0-3 7h6l-3-7ZM5 21h14"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {kind === 'cross' ? (
        <path
          d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      ) : null}
      {kind === 'briefcase' ? (
        <path
          d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M4 9h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9Zm0 4h16"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {kind === 'pin' ? (
        <path
          d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      ) : null}
    </svg>
  );
}

export function HarnessPage() {
  const { isDark } = useLandingTheme();
  useMarketingPageSeo({
    title: 'Harness — domain control for AIWEB Browser',
    description:
      'The Harness is the H on the browser bar — pick General, Legal, Medical, Jobs, or Location so AI answers stay in the right domain.',
    canonicalPath: HARNESS_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="harness-mkt">
        <section className="harness-mkt-hero" aria-label="Harness">
          <div className="harness-mkt-hero-copy">
            <div className="harness-mkt-brand-row">
              <span className="harness-mkt-brand-mark" aria-hidden>
                <HarnessMark size={48} />
              </span>
              <p className="harness-mkt-brand">Harness</p>
            </div>
            <h1 className="harness-mkt-headline">
              <span className="harness-mkt-headline-accent">Reduce AI slop.</span>
              Choose the context behind the answer.
            </h1>
            <p className="harness-mkt-support">
              Select a Harness in the browser bar to guide which sources and guidance shape the
              response. Choose General, Legal, Medical, or Jobs—or use Location to focus on Near me
              or a supported place.
            </p>
            <div className="harness-mkt-cta-row">
              <a className="harness-mkt-inpage" href="#harness-about">
                More information
              </a>
            </div>
          </div>
          <figure className="harness-mkt-hero-visual harness-mkt-hero-visual--control">
            <HarnessControlDemo />
          </figure>
        </section>

        <section id="harness-about" className="harness-mkt-define" aria-label="What Harness means">
          <div className="harness-mkt-define-inner">
            <div className="prosper-solution-biz-lede-point-row harness-mkt-define-row">
              <span className="harness-mkt-define-h" aria-hidden>
                H
              </span>
              <span className="harness-mkt-define-tagline">Harness</span>
            </div>
            <p className="prosper-solution-biz-definition harness-mkt-definition">
              <span className="prosper-solution-biz-definition-term">Harness</span>
              <span className="prosper-solution-biz-definition-pos">noun</span>
              <span className="prosper-solution-biz-definition-body">
                A selectable intelligence pack on the AIWEB Browser Bar that steers prompts toward
                relevant knowledge sources and applies the guidance and verification rules for that
                context. It works independently of Mode (Chat or Explore) and Model (such as
                All-For-One).
              </span>
            </p>
            <p className="harness-mkt-definition-note">
              In short: Mode shapes the interaction; Model provides the AI; Harness supplies the
              relevant knowledge and rules.
            </p>
          </div>
        </section>

        <section className="harness-mkt-modes" aria-label="Harness domains">
          <h2 className="harness-mkt-section-title">Domains in the H menu</h2>
          <p className="harness-mkt-section-lede">
            Pick a domain, or switch Location for near-me and curated places.
          </p>
          <ul className="harness-mkt-mode-list">
            {HARNESS_MODES.map((mode) => (
              <li key={mode.id} className={`harness-mkt-mode harness-mkt-mode--${mode.id}`}>
                <span className="harness-mkt-mode-icon-wrap" aria-hidden>
                  <ModeIcon kind={mode.icon} />
                </span>
                <div>
                  <h3 className="harness-mkt-mode-label">{mode.label}</h3>
                  <p className="harness-mkt-mode-detail">{mode.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <figure className="harness-mkt-mode-visual">
            <img
              src="/brand/harness/mode-menu.png"
              alt="Harness menu showing General, Legal, Medical, Jobs, and Location options."
            />
          </figure>
        </section>

        <section className="harness-mkt-bar" aria-label="Browser bar">
          <h2 className="harness-mkt-section-title">On the browser bar</h2>
          <p className="harness-mkt-section-lede">
            Harness sits with Search &amp; AI controls — beside the workspace selector, General
            mode, All-For-One, and the aiWh meter.
          </p>
          <figure className="harness-mkt-bar-visual">
            <img
              src="/brand/browser/browser-bar.png"
              alt="AIWEB Browser toolbar with Harness H, General mode, All-For-One, and aiWh meter."
            />
          </figure>
        </section>

        <section className="harness-mkt-close" aria-label="Explore AIWEB Browser">
          <h2 className="harness-mkt-close-title">Built into AIWEB Browser</h2>
          <p className="harness-mkt-close-lede">
            Open the H to keep answers in the right domain while you work.
          </p>
          <Link className="harness-mkt-close-cta" to={BROWSER_PATH}>
            Explore AIWEB Browser
          </Link>
        </section>
      </main>
    </div>
  );
}
