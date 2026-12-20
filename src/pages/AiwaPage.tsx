import { ArrowUpRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { AIWA_PATH, AIWEB_NETWORK_PATH, APP_SIGN_IN_URL, HOME_PATH } from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

const SA_TEXAS_AI_URL = 'https://www.satexasai.com';

export function AiwaPage() {
  const [params] = useSearchParams();
  const fromDoor = params.get('from') === 'door';
  const network = params.get('network');
  const networkLabel =
    network === 'sa-tx' ? 'San Antonio · AI-MAN' : fromDoor ? 'AI-PN · Public Network' : null;

  useMarketingPageSeo({
    title: 'AIWEB App | Connect to Your AI Network',
    description:
      'A Super Practical way to deploy your AI network across mobile and desktop. Connect your city, business, or community to its own AI assistant—San Antonio live at satexasai.com.',
    canonicalPath: AIWA_PATH,
  });

  return (
    <div className="landing-v2 landing-v2--dark">
      <LandingNavV2 />
      <main className="aiwa-mkt">
        <section className="aiwa-mkt-hero" aria-label="AI WEB APP">
          <div className="aiwa-mkt-hero-copy">
            <p className="aiwa-mkt-brand">AI WEB APP</p>
            {networkLabel ? (
              <p className="aiwa-mkt-context" aria-label="Active network context">
                {networkLabel}
                {networkLabel.startsWith('AI-PN')
                  ? ' · public internet access'
                  : ' · local + general'}
              </p>
            ) : null}
            <h1 className="aiwa-mkt-headline">
              A Super Practical way to deploy your AI network across mobile and desktop.
            </h1>
            <p className="aiwa-mkt-support">
              Connect to your AI network.{' '}
              <Link to={AIWEB_NETWORK_PATH}>Managed AI networks</Link>
              {' · '}
              <a href={APP_SIGN_IN_URL}>Sign in</a>
              {' · '}
              <Link to={HOME_PATH}>Home</Link>
            </p>
          </div>
          <figure className="aiwa-mkt-hero-visual">
            <img
              src="/corporate/aiwa/aiwa-phones.png"
              alt="AI WEB APP on two phones — conversational answers and turn-by-turn map navigation."
            />
          </figure>
        </section>

        <section className="aiwa-mkt-define" aria-label="AIWEB App definition">
          <div className="aiwa-mkt-define-card">
            <p className="aiwa-mkt-define-lead">
              <span className="aiwa-mkt-define-term">AIWEB App</span>{' '}
              <span className="aiwa-mkt-define-pos">noun</span>
            </p>
            <p className="aiwa-mkt-define-body">
              An{' '}
              <mark className="aiwa-mkt-define-mark">
                interactive application for deploying and using a managed AI network
              </mark>
              . Built on AIWEB’s agentic web framework, it brings together an AI runtime and AI
              service worker to connect an organization’s information, tools, and services to its
              own AI assistant—available across mobile and desktop.
            </p>
            <div className="aiwa-mkt-define-plain">
              <h2 className="aiwa-mkt-define-plain-title">In plain language</h2>
              <p className="aiwa-mkt-define-plain-body">
                Give your city, business, or community its own AI assistant, connected to its
                knowledge and services and ready to use across devices.
              </p>
            </div>
          </div>
        </section>

        <section className="aiwa-mkt-history" aria-label="A brief history of the web">
          <div className="aiwa-mkt-history-card">
            <p className="aiwa-mkt-history-eyebrow">A brief history of the web</p>
            <h2 className="aiwa-mkt-history-headline">From linked pages to AI experiences</h2>

            <ol className="aiwa-mkt-history-timeline">
              <li className="aiwa-mkt-history-step">
                <span className="aiwa-mkt-history-dot" aria-hidden />
                <div className="aiwa-mkt-history-step-body">
                  <p className="aiwa-mkt-history-year">1989</p>
                  <h3 className="aiwa-mkt-history-title">The Web</h3>
                  <p className="aiwa-mkt-history-detail">
                    Proposed at CERN. Linked pages open a new way to share information.
                  </p>
                </div>
              </li>
              <li className="aiwa-mkt-history-step">
                <span className="aiwa-mkt-history-dot" aria-hidden />
                <div className="aiwa-mkt-history-step-body">
                  <p className="aiwa-mkt-history-year">1990s</p>
                  <h3 className="aiwa-mkt-history-title">Web App</h3>
                  <p className="aiwa-mkt-history-detail">
                    The web becomes interactive. People begin using services directly in a browser.
                  </p>
                </div>
              </li>
              <li className="aiwa-mkt-history-step aiwa-mkt-history-step--now">
                <span className="aiwa-mkt-history-dot aiwa-mkt-history-dot--now" aria-hidden />
                <div className="aiwa-mkt-history-step-body aiwa-mkt-history-now">
                  <p className="aiwa-mkt-history-year aiwa-mkt-history-year--now">2026</p>
                  <h3 className="aiwa-mkt-history-title aiwa-mkt-history-title--now">AI Web App</h3>
                  <p className="aiwa-mkt-history-detail">
                    New agentic web framework with AI runtime and AI service worker.
                  </p>
                </div>
              </li>
            </ol>

            <p className="aiwa-mkt-history-notes">
              <span>1989 Web proposal at CERN</span>
            </p>
          </div>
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
