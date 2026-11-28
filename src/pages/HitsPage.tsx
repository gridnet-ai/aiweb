import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { HITS_PATH } from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/pitchdeck/prosper.css';

const HITS_SIGNALS = [
  {
    id: 'human',
    label: 'Human',
    detail: 'People opening AIWEB Pages from browsers, links, and assistants.',
  },
  {
    id: 'ai',
    label: 'AI',
    detail: 'Agents and crawlers that discover, read, and act on your pages.',
  },
  {
    id: 'search',
    label: 'Search',
    detail: 'Search engines and retrieval systems that surface your business.',
  },
  {
    id: 'page',
    label: 'Page',
    detail: 'Signals tied to each AIWEB Page — what got visited, and how often.',
  },
] as const;

export function HitsPage() {
  const { isDark } = useLandingTheme();
  useMarketingPageSeo({
    title: 'HITS — Human & Intelligent Traffic Signals',
    description:
      'HITS is Google Analytics for AI — analytics for the AI web, measuring how people, search engines, and AI agents find and visit a business’s pages.',
    canonicalPath: HITS_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="hits-mkt">
        <section className="hits-mkt-hero" aria-label="HITS">
          <div className="hits-mkt-hero-copy">
            <p className="hits-mkt-brand">HITS</p>
            <h1 className="hits-mkt-headline">Google Analytics for AI.</h1>
            <p className="hits-mkt-support">
              See how people, search engines, and AI agents find and visit your business on the AI
              web.
            </p>
            <div className="hits-mkt-cta-row">
              <a className="hits-mkt-inpage" href="#hits-about">
                More information
              </a>
            </div>
          </div>
          <figure className="hits-mkt-hero-visual">
            <img
              src="/corporate/browser/aiweb-browser-hits-macbook.png"
              alt="MacBook showing HITS — Human & Intelligent Traffic Signals dashboard over time."
            />
          </figure>
        </section>

        <section id="hits-about" className="hits-mkt-define" aria-label="What HITS means">
          <div className="hits-mkt-define-inner">
            <div className="prosper-solution-biz-lede-point-row hits-mkt-define-row">
              <span
                className="prosper-solution-biz-lede-icon prosper-solution-biz-lede-icon--hits"
                aria-hidden
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 20v-7M12 20V8M19 20V3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="hits-mkt-define-tagline">HITS — Google Analytics for AI.</span>
            </div>
            <p className="prosper-solution-biz-definition hits-mkt-definition">
              <span className="prosper-solution-biz-definition-term">HITS</span>
              <span className="prosper-solution-biz-definition-pos">noun</span>
              <span className="prosper-solution-biz-definition-body">
                Human and Intelligence Traffic Signals — analytics for the AI web, measuring how
                people, search engines, and AI agents find and visit a business’s pages.
              </span>
            </p>
          </div>
        </section>

        <section className="hits-mkt-signals" aria-label="What HITS measures">
          <div className="hits-mkt-signals-head">
            <h2 className="hits-mkt-section-title">What gets measured</h2>
            <p className="hits-mkt-section-lede">
              One dashboard for the traffic that matters when customers and agents discover you.
            </p>
          </div>
          <ul className="hits-mkt-signal-list">
            {HITS_SIGNALS.map((signal) => (
              <li key={signal.id} className={`hits-mkt-signal hits-mkt-signal--${signal.id}`}>
                <span className="hits-mkt-signal-dot" aria-hidden />
                <div className="hits-mkt-signal-copy">
                  <h3 className="hits-mkt-signal-label">{signal.label}</h3>
                  <p className="hits-mkt-signal-detail">{signal.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="hits-mkt-why" aria-label="Why HITS">
          <div className="hits-mkt-why-copy">
            <h2 className="hits-mkt-section-title">Built for AI SEO</h2>
            <p className="hits-mkt-section-lede">
              Foundation models move faster than businesses can adopt them. HITS shows whether your
              AIWEB Pages are being found — by people, search, and AI agents — so you can publish,
              measure, and improve.
            </p>
          </div>
          <figure className="hits-mkt-why-visual">
            <img
              src="/corporate/browser/aiweb-browser-hits-dashboard.png"
              alt="HITS dashboard — Human & Intelligent Traffic Signals over time."
            />
          </figure>
        </section>

        <section className="hits-mkt-close" aria-label="HITS question">
          <h2 className="hits-mkt-close-title">How many HITS did your page get this month?</h2>
        </section>
      </main>
    </div>
  );
}
