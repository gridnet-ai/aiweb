import { Link } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { AIWA_PATH, HOME_PATH } from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

export function AiwaPage() {
  const { isDark } = useLandingTheme();

  useMarketingPageSeo({
    title: 'AI WEB APP — agentic search and maps',
    description:
      'Ask about a place, get grounded answers, and navigate with AI WEB APP — the agentic mobile experience on the AIWEB.',
    canonicalPath: AIWA_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="aiwa-mkt">
        <section className="aiwa-mkt-hero" aria-label="AI WEB APP">
          <div className="aiwa-mkt-hero-copy">
            <p className="aiwa-mkt-brand">AI WEB APP</p>
            <h1 className="aiwa-mkt-headline">Ask a place. Get answers. Go.</h1>
            <p className="aiwa-mkt-support">
              Agentic chat and maps for local questions — with a clear aiWh meter so usage stays
              visible.
            </p>
          </div>
          <figure className="aiwa-mkt-hero-visual">
            <img
              src="/corporate/aiwa/aiwa-phones.png"
              alt="AI WEB APP on two phones — conversational answers and turn-by-turn map navigation."
            />
          </figure>
        </section>

        <section className="aiwa-mkt-close" aria-label="Back to home">
          <Link className="aiwa-mkt-close-cta" to={HOME_PATH}>
            Back to home
          </Link>
        </section>
      </main>
    </div>
  );
}
