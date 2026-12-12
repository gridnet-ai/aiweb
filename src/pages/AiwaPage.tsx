import { ArrowUpRight } from 'lucide-react';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { AIWA_PATH } from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

const SA_TEXAS_AI_URL = 'https://www.satexasai.com';

export function AiwaPage() {
  useMarketingPageSeo({
    title: 'AI WEB APP — agentic search and maps',
    description:
      'Ask about a place, get grounded answers, and navigate with AI WEB APP — the agentic mobile experience on the AIWEB.',
    canonicalPath: AIWA_PATH,
  });

  return (
    <div className="landing-v2 landing-v2--dark">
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

        <section className="aiwa-mkt-live" aria-label="Live in San Antonio">
          <div className="aiwa-mkt-live-copy">
            <p className="aiwa-mkt-live-eyebrow">Live product</p>
            <h2 className="aiwa-mkt-live-title">Try SA Texas AI</h2>
            <p className="aiwa-mkt-live-support">The AI Agent for San Antonio</p>
            <a
              className="aiwa-mkt-live-cta"
              href={SA_TEXAS_AI_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Check it out
              <ArrowUpRight size={16} strokeWidth={2.25} aria-hidden />
            </a>
          </div>
          <figure className="aiwa-mkt-live-visual">
            <img
              src="/corporate/aiwa/sa-texas-ai-live.jpg"
              alt="SA Texas AI flyer — Be the local business AI can find, with the San Antonio skyline and product screens."
            />
          </figure>
        </section>
      </main>
    </div>
  );
}
