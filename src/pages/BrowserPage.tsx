import { AiWhMeterIcon } from '@/components/corp/AiWhMeterIcon';
import { BrowserDownloadCta } from '@/components/corp/BrowserLaunchWaitlist';
import { HarnessMark } from '@/components/corp/HarnessMark';
import { LandingHowItWorks } from '@/components/corp/LandingParadoxV2';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import {
  AIWH_PATH,
  BROWSER_PATH,
  HARNESS_PATH,
  HITS_PATH,
  PAGE_PATH,
  PHONE_PATH,
} from '@/lib/corpSiteRoutes';
import { Link } from 'react-router-dom';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/pitchdeck/prosper.css';

const BROWSER_TOOLS = [
  {
    id: 'harness',
    eyebrow: 'Flagship',
    title: 'Harness',
    body: 'The Harness switch is the flagship of AIWEB Browser. Tap H on the browser bar and choose General, Legal, Medical, Jobs, or Location — so prompts stay in the right domain while you Chat, Explore, Map, or work.',
    href: HARNESS_PATH,
    cta: 'Learn more',
    image: null,
  },
  {
    id: 'aiwh',
    eyebrow: 'Meter',
    title: 'aiWh',
    body: 'See AI activity as you work. One aiWh is one metered unit of intelligence work on the AI Web.',
    href: AIWH_PATH,
    cta: 'Learn more',
    image: {
      src: '/brand/aiwh/aiwh-hero-macbook.png',
      alt: 'MacBook showing the aiWh meter in AIWEB Browser.',
    },
  },
  {
    id: 'hits',
    eyebrow: 'Analytics',
    title: 'HITS',
    body: 'Google Analytics for AI — measure how people, search, and agents find your AIWEB Pages.',
    href: HITS_PATH,
    cta: 'Learn more',
    image: {
      src: '/corporate/browser/aiweb-browser-hits-macbook.png',
      alt: 'MacBook showing the HITS dashboard.',
    },
  },
  {
    id: 'pages',
    eyebrow: 'Publish',
    title: 'AIWEB Page',
    body: 'Create and publish pages people and AI can find — then improve them with HITS.',
    href: PAGE_PATH,
    cta: 'Learn more',
    image: {
      src: '/images/promo/browser-window-mark-check.svg',
      alt: 'Browser window with check mark.',
    },
  },
  {
    id: 'phone',
    eyebrow: 'Reach',
    title: 'AIWEB Phone',
    body: 'Your direct business line when customers call from AI assistants.',
    href: PHONE_PATH,
    cta: 'Learn more',
    image: {
      src: '/corporate/browser/aiweb-business-dial-phone.png',
      alt: 'AIWEB Phone dialer.',
    },
  },
] as const;

const BROWSER_DESTINATIONS = [
  {
    id: 'chat',
    title: 'Chat',
    detail: 'Ask anything with attachments, voice, and send — grounded by Harness.',
  },
  {
    id: 'explore',
    title: 'Explore',
    detail: 'Browse the AI web with the same familiar controls you already know.',
  },
  {
    id: 'map',
    title: 'Map',
    detail: 'Work with place-aware answers when Location is on the Harness.',
  },
  {
    id: 'games',
    title: 'Games',
    detail: 'Practical play surfaces built into the same browser you use for work.',
  },
] as const;

const BROWSER_AUDIENCES = [
  {
    id: 'business',
    title: 'Business',
    detail: 'Publish pages, meter AI work, and take Calls from assistants — in one browser.',
  },
  {
    id: 'students',
    title: 'Students',
    detail: 'Research with General or Jobs harnesses and see aiWh as you study.',
  },
  {
    id: 'government',
    title: 'Government',
    detail: 'Keep answers in verified domains — Legal and Medical packs when you need them.',
  },
  {
    id: 'home',
    title: 'Home',
    detail: 'A familiar browser for everyday AI — clear, practical, and metered.',
  },
] as const;

function HitsBarsIcon() {
  return (
    <svg className="browser-mkt-tool-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 20v-7M12 20V8M19 20V3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrowserPage() {
  const { isDark } = useLandingTheme();
  useMarketingPageSeo({
    title: 'AIWEB Browser — Google Chrome for AI',
    description:
      'Super practical AI in a familiar browser — Harness, aiWh, Pages, HITS, and Phone. Be the first to know when AIWEB Browser download opens.',
    canonicalPath: BROWSER_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="browser-mkt">
        <section className="browser-mkt-hero" aria-label="AIWEB Browser">
          <div className="browser-mkt-hero-copy">
            <p className="browser-mkt-brand">AIWEB Browser</p>
            <h1 className="browser-mkt-headline">Google Chrome for AI.</h1>
            <p className="browser-mkt-support">
              Super practical AI in a familiar browser — Harness for domains, aiWh for metering,
              Pages and HITS for the AI web every business needs.
            </p>
            <div className="browser-mkt-cta-row">
              <BrowserDownloadCta className="browser-mkt-download" source="browser-hero">
                Download
              </BrowserDownloadCta>
              <a className="browser-mkt-inpage" href="#browser-harness">
                See Harness
              </a>
            </div>
          </div>
          <figure className="browser-mkt-hero-visual">
            <img
              src="/corporate/browser/aiweb-browser-solution-macbook.png"
              alt="MacBook showing AIWEB Browser with AIWEB Phone dialer open beside a chat workspace."
            />
          </figure>
        </section>

        <section
          id="browser-harness"
          className="browser-mkt-flagship"
          aria-label="Harness flagship"
        >
          <figure className="browser-mkt-flagship-visual browser-mkt-flagship-visual--stack">
            <img
              src="/brand/browser/browser-bar.png"
              alt="AIWEB Browser bar with Harness H, General mode, All-For-One, and aiWh meter."
            />
            <img
              src="/brand/browser/browser-bar-overview.png"
              alt="AIWEB Browser bar overview — Harness H in Search & AI controls with the aiWh meter."
            />
          </figure>
        </section>

        <section className="browser-mkt-tools" aria-label="Browser tools">
          <h2 className="browser-mkt-section-title">Everything in one browser</h2>
          <p className="browser-mkt-section-lede">
            Download once. Sell less complexity — Pages, Phone, HITS, and aiWh ship with the same
            bar that runs Harness.
          </p>
          <ul className="browser-mkt-tool-list">
            {BROWSER_TOOLS.map((tool) => (
              <li
                key={tool.id}
                className={`browser-mkt-tool${tool.image ? '' : ' browser-mkt-tool--copy-only'}`}
              >
                <div className="browser-mkt-tool-copy">
                  <p className="browser-mkt-tool-eyebrow">{tool.eyebrow}</p>
                  <h3 className="browser-mkt-tool-title">
                    {tool.id === 'harness' ? (
                      <HarnessMark className="browser-mkt-tool-icon" size={22} />
                    ) : null}
                    {tool.id === 'aiwh' ? (
                      <AiWhMeterIcon className="browser-mkt-tool-icon" value={0.5} max={1} size={22} />
                    ) : null}
                    {tool.id === 'hits' ? <HitsBarsIcon /> : null}
                    <span>{tool.title}</span>
                  </h3>
                  <p className="browser-mkt-tool-body">{tool.body}</p>
                  <Link className="browser-mkt-learn" to={tool.href}>
                    {tool.cta}
                  </Link>
                </div>
                {tool.image ? (
                  <figure className="browser-mkt-tool-visual">
                    <img src={tool.image.src} alt={tool.image.alt} />
                  </figure>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="browser-mkt-destinations" aria-label="Browser destinations">
          <h2 className="browser-mkt-section-title">Destinations on the bar</h2>
          <p className="browser-mkt-section-lede">
            Chat, Explore, Map, and Games — sold as one browser experience, steered by Harness.
          </p>
          <ul className="browser-mkt-dest-list">
            {BROWSER_DESTINATIONS.map((item) => (
              <li key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
          <figure className="browser-mkt-dest-visual">
            <img
              src="/brand/browser/browser-bar.png"
              alt="AIWEB Browser bar with Chat, Explore, Map, Games, Pages, and HITS."
            />
          </figure>
        </section>

        <LandingHowItWorks markerId="browser-hiw-arrow" />

        <section className="browser-mkt-audiences" aria-label="Who AIWEB Browser is for">
          <h2 className="browser-mkt-section-title">Built for every practical desk</h2>
          <p className="browser-mkt-section-lede">
            One download for business, campus, civic teams, and home — same Harness, same meter.
          </p>
          <ul className="browser-mkt-audience-list">
            {BROWSER_AUDIENCES.map((item) => (
              <li key={item.id} className={`browser-mkt-audience browser-mkt-audience--${item.id}`}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="browser-mkt-close" aria-label="Download AIWEB Browser">
          <h2 className="browser-mkt-close-title">Start with a familiar browser.</h2>
          <p className="browser-mkt-close-lede">
            Harness is the switch. aiWh is the meter. Download AIWEB Browser and make AI super
            practical.
          </p>
          <BrowserDownloadCta className="browser-mkt-download" source="browser-close">
            Download
          </BrowserDownloadCta>
        </section>
      </main>
    </div>
  );
}
