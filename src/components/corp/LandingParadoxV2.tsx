import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Mail,
  Phone,
  Play,
  Send,
} from 'lucide-react';
import { INDUSTRY_VERTICALS } from '@/lib/industryVerticals';
import { CHATGPT_AIWEB_PLUGIN_HREF } from '@/components/corp/LandingNavV2';
import { PhoneInstallCards } from '@/components/corp/PhoneInstallCards';
import { businessCheckoutUrl } from '@/lib/stripeCheckout';
import { PublisherPricingTable } from '@/components/corp/PublisherPricingTable';
import {
  PRIVACY_PATH,
  TERMS_PATH,
  OS_PATH,
  PHONE_CHECKOUT_URL,
  AIWH_PATH,
  AIWA_PATH,
  AIWEB_NETWORK_PATH,
  BROWSER_PATH,
  HITS_PATH,
} from '@/lib/corpSiteRoutes';
import { SITE_ORIGIN } from '@/lib/aiWebCompanyBrand';
import { AIWEB_AI_NUMBER_EXAMPLE, AIWEB_CALL_FAQS, AIWEB_NETWORK_FAQS } from '@/lib/siteSeo';
import { WelcomeCloudCarousel } from '@/components/WelcomeCloudCarousel';
import { HowItWorksLoopDiagram } from '@/components/HowItWorksLoopDiagram';
import { AiWhMeterIcon } from '@/components/corp/AiWhMeterIcon';
import { AiWifiRouterSection } from '@/components/corp/AiWifiRouterSection';
import { PhizzyFilmsSection } from '@/components/corp/PhizzyFilmsSection';
import { NetworkCoverageMap } from '@/components/corp/NetworkCoverageMap';
import '@/pitchdeck/prosper.css';

const LANDING_HIW_STEPS = [
  {
    id: 'open',
    title: 'Open AIWEB Browser',
    detail: 'Start with a familiar browser.',
    icon: {
      src: '/corporate/browser/aiweb-browser-hiw-open-icon.png',
      alt: 'MacBook showing AIWEB Browser with AIWEB Phone dialer.',
    },
  },
  {
    id: 'publish',
    title: 'Create + publish',
    detail: 'an AIWEB Page. Tell people and AI what you offer.',
    icon: {
      src: '/images/promo/browser-window-mark-check.svg',
      alt: 'Browser window with green check.',
    },
  },
  {
    id: 'discover',
    title: 'People + AI agents find it',
    detail: 'HITS track activity. AIWEB Phone receives calls.',
    signals: ['Human', 'AI', 'Search', 'Page signals'],
    icon: {
      src: '/corporate/browser/aiweb-browser-hiw-hits-icon.png',
      alt: 'MacBook showing HITS dashboard.',
    },
  },
  {
    id: 'review',
    title: 'Review + improve',
    detail: 'Use HITS to see what’s happening. Update this page or publish another.',
    icon: {
      src: '/images/promo/browser-window-mark-plus.svg',
      alt: 'Browser window with plus.',
    },
  },
] as const;

type LandingPage = 'home' | 'os' | 'plugin' | 'phone';

const LEAD_TARGETS = ['ChatGPT', 'Muse', 'Claude', 'Grok', 'Anthropic', 'Internet'] as const;

const PHONE_HERO_ASSISTANTS = [
  {
    id: 'chatgpt',
    label: 'ChatGPT',
    src: '/images/promo/chatgpt-mark.png',
    srcOnDark: '/images/promo/assistants-on-dark/chatgpt-mark-white.svg',
  },
  { id: 'claude', label: 'Claude', src: '/images/promo/claude-mark.png' },
  { id: 'gemini', label: 'Gemini', src: '/images/promo/gemini-mark.png' },
  {
    id: 'grok',
    label: 'Grok',
    src: '/images/promo/grok-mark.png',
    srcOnDark: '/images/promo/assistants-on-dark/grok-mark-white.png',
  },
  { id: 'muse', label: 'Muse', src: '/images/promo/muse-mark.png' },
  {
    id: 'web',
    label: 'Internet',
    src: '/images/promo/web-mark.png',
    srcOnDark: '/images/promo/assistants-on-dark/web-mark-white.png',
  },
] as const;

const PHONE_LISTING_CARDS = [
  {
    id: 'taco-fiesta',
    src: '/images/promo/phone-listings/taco-fiesta-catering.jpg',
    label: 'Taco Fiesta Catering',
  },
  {
    id: 'hill-country-law',
    src: '/images/promo/phone-listings/hill-country-law.jpg',
    label: 'Hill Country Law Group',
  },
  {
    id: 'austin-health',
    src: '/images/promo/phone-listings/austin-health-clinic.jpg',
    label: 'Austin Family Health Clinic',
  },
  {
    id: 'bluebonnet-cpa',
    src: '/images/promo/phone-listings/bluebonnet-cpa.jpg',
    label: 'Bluebonnet CPA & Advisory',
  },
  {
    id: 'capital-city-plumbing',
    src: '/images/promo/phone-listings/capital-city-plumbing.jpg',
    label: 'Capital City Plumbing',
  },
  {
    id: 'longhorn-electric',
    src: '/images/promo/phone-listings/longhorn-electric.jpg',
    label: 'Longhorn Electric Services',
  },
  {
    id: 'green-horizon',
    src: '/images/promo/phone-listings/green-horizon-lawncare.jpg',
    label: 'Green Horizon Lawncare',
  },
  {
    id: 'hill-country-catering',
    src: '/images/promo/phone-listings/hill-country-catering.jpg',
    label: 'Hill Country Catering Co.',
  },
  {
    id: 'austin-river-tours',
    src: '/images/promo/phone-listings/austin-river-tours.jpg',
    label: 'Austin River Tours',
  },
  {
    id: 'vinyl-vault',
    src: '/images/promo/phone-listings/vinyl-vault.jpg',
    label: 'Vinyl Vault Records',
  },
  {
    id: 'riverdale-university',
    src: '/images/promo/phone-listings/riverdale-university.jpg',
    label: 'Riverdale University',
  },
  {
    id: 'thread-and-co',
    src: '/images/promo/phone-listings/thread-and-co.jpg',
    label: 'Thread & Co Boutique',
  },
  {
    id: 'pedal-works',
    src: '/images/promo/phone-listings/pedal-works.jpg',
    label: 'Pedal Works Bike Shop',
  },
  {
    id: 'austin-parks',
    src: '/images/promo/phone-listings/austin-parks.jpg',
    label: 'Austin Parks',
  },
  {
    id: 'morgan-lee-art',
    src: '/images/promo/phone-listings/morgan-lee-art.jpg',
    label: 'Morgan Lee Fine Art',
  },
  {
    id: 'lumen-creative',
    src: '/images/promo/phone-listings/lumen-creative.jpg',
    label: 'Lumen Creative Studio',
  },
] as const;

function HeroLeadInboxTitle() {
  return (
    <h2 className="lv2p-hero-phone-title lv2p-hero-lead-title">
      <span className="lv2p-hero-lead-title-line">
        Your inbox when customers call you from{' '}
        <span className="lv2p-hero-lead-title-marks" aria-label="AI assistants and the web">
          {PHONE_HERO_ASSISTANTS.map((assistant) => {
            const markClass = [
              assistant.id === 'web' ? 'lv2p-hero-lead-title-mark--web' : '',
              assistant.id === 'chatgpt' ? 'lv2p-hero-lead-title-mark--chatgpt' : '',
            ]
              .filter(Boolean)
              .join(' ');
            if ('srcOnDark' in assistant && assistant.srcOnDark) {
              return (
                <span
                  key={assistant.id}
                  className={['lv2p-hero-lead-title-mark', markClass].filter(Boolean).join(' ')}
                >
                  <img className="lv2p-hero-phone-assistant--light" src={assistant.src} alt="" />
                  <img
                    className="lv2p-hero-phone-assistant--dark"
                    src={assistant.srcOnDark}
                    alt=""
                  />
                </span>
              );
            }
            return (
              <img
                key={assistant.id}
                className={markClass || undefined}
                src={assistant.src}
                alt=""
              />
            );
          })}
        </span>
      </span>
    </h2>
  );
}

function HeroDmHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % LEAD_TARGETS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const active = LEAD_TARGETS[index];

  return (
    <h1
      className="lv2p-hero-dm"
      aria-label={`Spend less money generating more leads from ${active}`}
    >
      <span className="lv2p-hero-dm-fixed">Spend less money generating more leads from&nbsp;</span>
      <span className="lv2p-hero-dm-rotator" aria-hidden="true">
        {LEAD_TARGETS.map((name, i) => (
          <span key={name} className={i === index ? 'is-active' : undefined}>
            {name}
          </span>
        ))}
      </span>
    </h1>
  );
}

function PhoneListingCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % PHONE_LISTING_CARDS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = PHONE_LISTING_CARDS[index];

  return (
    <div
      className="lv2p-hero-phone-example"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div
        className="lv2p-hero-phone-example-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="Example AIWEB Phone listings"
      >
        {PHONE_LISTING_CARDS.map((card, cardIndex) => (
          <figure
            key={card.id}
            className={[
              'lv2p-hero-phone-example-slide',
              cardIndex === index ? 'lv2p-hero-phone-example-slide--active' : '',
            ].join(' ')}
            aria-hidden={cardIndex !== index}
          >
            <img
              className="lv2p-hero-phone-example-card"
              src={card.src}
              alt={`Example AIWEB Phone listing — ${card.label}`}
              width={819}
              height={1024}
              decoding="async"
              loading={cardIndex === 0 ? 'eager' : 'lazy'}
            />
          </figure>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {active.label}
      </p>
      <div className="lv2p-hero-phone-example-dots" role="tablist" aria-label="Listing examples">
        {PHONE_LISTING_CARDS.map((card, cardIndex) => (
          <button
            key={card.id}
            type="button"
            role="tab"
            aria-selected={cardIndex === index}
            aria-label={`Show ${card.label}`}
            className={[
              'lv2p-hero-phone-example-dot',
              cardIndex === index ? 'lv2p-hero-phone-example-dot--active' : '',
            ].join(' ')}
            onClick={() => setIndex(cardIndex)}
          />
        ))}
      </div>
    </div>
  );
}

function HeroPhoneDialAnimation({ number = AIWEB_AI_NUMBER_EXAMPLE }: { number?: string }) {
  const [visible, setVisible] = useState(0);
  const [phase, setPhase] = useState<'dial' | 'hold' | 'clear'>('dial');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      setVisible(number.length);
      setPhase('hold');
      return;
    }

    let timer = 0;
    if (phase === 'dial') {
      if (visible >= number.length) {
        timer = window.setTimeout(() => setPhase('hold'), 900);
      } else {
        const next = number[visible] ?? '';
        const delay = next === '-' ? 220 : 140;
        timer = window.setTimeout(() => setVisible((n) => n + 1), delay);
      }
    } else if (phase === 'hold') {
      timer = window.setTimeout(() => setPhase('clear'), 1600);
    } else {
      timer = window.setTimeout(() => {
        setVisible(0);
        setPhase('dial');
      }, 420);
    }

    return () => window.clearTimeout(timer);
  }, [number, phase, visible]);

  const shown = phase === 'clear' ? '' : number.slice(0, visible);
  const head = shown.slice(0, -1);
  const tail = shown.slice(-1);
  const pressTail = phase === 'dial' && /\d/.test(tail);

  return (
    <p
      className="lv2p-hero-phone-dial"
      aria-label={`Example AI Number ${number}`}
      aria-live="polite"
    >
      <span className="lv2p-hero-phone-dial-prefix" aria-hidden>
        AI is the area code
      </span>
      <span className="lv2p-hero-phone-dial-number" aria-hidden>
        {shown ? (
          <>
            {head}
            <span key={`${visible}-${tail}`} className={pressTail ? 'is-pressing' : undefined}>
              {tail}
            </span>
          </>
        ) : (
          '\u00A0'
        )}
        <span className={`lv2p-hero-phone-dial-caret${phase === 'hold' ? ' is-idle' : ''}`} />
      </span>
    </p>
  );
}

const NETWORK_SCOPES = [
  {
    id: 'lan',
    scope: 'Local scope',
    title: 'AI-LAN',
    detail: 'A building, campus, or similarly contained environment. Pool range is a sizing guideline.',
    poolValue: '<1M',
  },
  {
    id: 'man',
    scope: 'Metropolitan scope',
    title: 'AI-MAN',
    detail: 'A district, city, or metropolitan network. Pool range is a sizing guideline.',
    poolValue: '1–50M',
  },
  {
    id: 'wan',
    scope: 'Wide-area scope',
    title: 'AI-WAN',
    detail:
      'A wide-area network or connected network of cities and organizations. Pool range is a sizing guideline.',
    poolValue: '50M+',
  },
] as const;

function HeroNetworkDeploy() {
  return (
    <section id="network" className="lv2p-network" aria-label="AIWEB managed AI networks">
      <div className="lv2p-network-copy">
        <h2 className="lv2p-network-headline">
          We deploy{' '}
          <span className="lv2p-network-headline-mark">Super Practical</span> managed AI
          networks for cities and enterprises.
        </h2>
        <p className="lv2p-network-support">
          Building America’s most secure AI network.
        </p>
      </div>
      <NetworkCoverageMap showDesktopDetail={false} />
    </section>
  );
}

function NetworkEnterpriseBand() {
  return (
    <section id="enterprise" className="ain-mkt-band ain-mkt-band--split" aria-label="For enterprise">
      <div className="ain-mkt-band-copy">
        <p className="ain-mkt-band-eyebrow">For enterprise</p>
        <h2 className="ain-mkt-band-title">Your AI network, built around your business.</h2>
        <Link className="ain-mkt-band-cta" to={`${AIWEB_NETWORK_PATH}#enterprise`}>
          Learn more
          <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
        </Link>
      </div>
      <figure className="ain-mkt-band-media">
        <img
          src="/corporate/network/people-enterprise-portable.jpg"
          alt="A team collaborating around a laptop beside a portable Ai-WiFi router."
        />
      </figure>
    </section>
  );
}

function NetworkCommunitiesBand() {
  return (
    <section
      id="communities"
      className="ain-mkt-band ain-mkt-band--split ain-mkt-band--flip"
      aria-label="For communities and government"
    >
      <div className="ain-mkt-band-copy">
        <p className="ain-mkt-band-eyebrow">For Communities &amp; Gov</p>
        <h2 className="ain-mkt-band-title">Street-smart AI for the place you call home.</h2>
        <Link className="ain-mkt-band-cta" to={`${AIWEB_NETWORK_PATH}#cities`}>
          Learn more
          <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
        </Link>
      </div>
      <figure className="ain-mkt-band-media">
        <img
          src="/corporate/network/san-antonio-skyline.webp"
          alt="San Antonio skyline at sunrise — Tower Life Building and downtown."
        />
      </figure>
    </section>
  );
}

function useAiWhMeterInView(threshold = 0.35) {
  const ref = useRef<HTMLElement | null>(null);
  const [meterValue, setMeterValue] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  useEffect(() => {
    if (!inView) {
      setMeterValue(0);
      return;
    }
    const target = 26;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMeterValue(target);
      return;
    }
    setMeterValue(0);
    let frame = 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setMeterValue(target * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  return { ref, meterValue, inView };
}

function NetworkScopesBand() {
  const { ref: sectionRef, meterValue, inView } = useAiWhMeterInView(0.2);

  return (
    <section
      ref={sectionRef}
      id="network-scopes"
      className={`lv2p-scopes${inView ? ' is-inview' : ''}`}
      aria-label="Three network scopes"
    >
      <div className="lv2p-scopes-inner">
        <h2 className="lv2p-scopes-headline">Deploy Your AI Network Today</h2>

        <ul className="lv2p-scopes-grid">
          {NETWORK_SCOPES.map((item) => (
            <li key={item.id} className="lv2p-scopes-card">
              <span className="lv2p-scopes-card-pool-meter-wrap" aria-hidden>
                <AiWhMeterIcon
                  className="lv2p-scopes-card-pool-meter"
                  value={meterValue}
                  max={50}
                  size={112}
                />
              </span>
              <p className="lv2p-scopes-card-scope">{item.scope}</p>
              <h3 className="lv2p-scopes-card-title">{item.title}</h3>
              <div className="lv2p-scopes-card-pool">
                <p className="lv2p-scopes-card-pool-value">
                  {item.poolValue}
                  <span className="lv2p-scopes-card-pool-unit">aiWh</span>
                </p>
              </div>
              <p className="lv2p-scopes-card-detail">{item.detail}</p>
            </li>
          ))}
        </ul>

        <div className="lv2p-scopes-cta">
          <Link className="lv2p-scopes-learn" to={AIWEB_NETWORK_PATH}>
            Learn more
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HeroCoverBrand() {
  return (
    <section id="cover" className="lv2p-cover" aria-label="AIWEB Browser">
      <div className="lv2p-cover-brand">
        <h2 className="lv2p-cover-headline">AIWEB Browser</h2>
        <p className="lv2p-cover-tagline">
          Solutions for the agentic web every business needs.
        </p>
      </div>
      <div className="lv2p-cover-visual">
        <div className="lv2p-cover-phone-pair">
          <img
            className="lv2p-cover-backdrop"
            src="/corporate/browser/aiweb-browser-hits-dashboard.png"
            alt="HITS dashboard — Human & Intelligent Traffic Signals over time."
          />
          <figure className="lv2p-cover-laptop-wrap">
            <img
              className="lv2p-cover-laptop"
              src="/corporate/browser/aiweb-browser-discover-macbook.png"
              alt="MacBook showing AIWEB Browser with AIWEB Phone dialer open beside a chat workspace."
            />
            <Link className="lv2p-cover-learn" to={BROWSER_PATH}>
              Learn more
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </Link>
          </figure>
        </div>
      </div>
    </section>
  );
}

function HeroAiwaBrand() {
  return (
    <section id="aiwa" className="lv2p-aiwa" aria-label="AI WEB APP">
      <div className="lv2p-aiwa-brand">
        <h2 className="lv2p-aiwa-headline">AI WEB APP</h2>
        <p className="lv2p-aiwa-tagline">
          Connect to your AI network. Give your city, business, or community its own AI assistant.
        </p>
      </div>
      <div className="lv2p-aiwa-visual">
        <figure className="lv2p-aiwa-phones-wrap">
          <img
            className="lv2p-aiwa-phones"
            src="/corporate/aiwa/aiwa-phones.png"
            alt="Two phones showing AI WEB APP chat and map navigation for San Antonio."
          />
          <Link className="lv2p-aiwa-learn" to={AIWA_PATH}>
            Learn more
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
          </Link>
        </figure>
      </div>
    </section>
  );
}

function LandingDiffusionGap() {
  return (
    <section
      id="diffusion-gap"
      className="lv2p-pitch-section lv2p-pitch-diffusion"
      aria-label="The Diffusion Gap"
    >
      <div className="prosper-problem-biz-copy">
        <h2 className="prosper-problem-biz-headline">
          <span className="prosper-problem-biz-headline-line">The Diffusion Gap</span>
        </h2>
        <p className="prosper-problem-biz-lede">
          AI capabilities are being created faster than they’re spreading through the market. As
          foundation models advance faster than companies can adopt them, the opportunity for
          application-layer businesses grows.
        </p>
        <p className="prosper-problem-biz-lede-attribution">
          Sequoia partner Pat Grady, during the AI Ascent 2026 keynote.
        </p>
      </div>
    </section>
  );
}

function LandingSolution() {
  return (
    <section
      id="solution"
      className="lv2p-pitch-section lv2p-pitch-solution"
      aria-label="The solution"
    >
      <div className="prosper-solution-biz-copy">
        <ul className="prosper-solution-biz-lede-points">
          <li className="prosper-solution-biz-lede-point--defined">
            <div className="prosper-solution-biz-lede-point-row">
              <img
                className="prosper-solution-biz-lede-icon"
                src="/brand/browser/icon/aiweb-browser-mark.png"
                alt=""
                aria-hidden
              />
              <span>AIWEB Browser — Google Chrome for AI.</span>
            </div>
            <p className="prosper-solution-biz-definition">
              <span className="prosper-solution-biz-definition-term">AIWEB Browser</span>
              <span className="prosper-solution-biz-definition-pos">noun</span>
              <span className="prosper-solution-biz-definition-body">
                the browser for surfing the AI web — a familiar way for people and AI agents to
                find, open, and use AIWEB Pages.
              </span>
            </p>
            <Link className="lv2p-pitch-learn" to={BROWSER_PATH}>
              Learn more
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </Link>
          </li>
        </ul>
      </div>
      <figure className="prosper-solution-biz-visual prosper-solution-biz-visual--laptop">
        <span className="prosper-solution-biz-phone-wrap prosper-solution-biz-phone-wrap--laptop">
          <img
            src="/corporate/browser/aiweb-browser-solution-macbook.png"
            alt="MacBook showing AIWEB Browser with AIWEB Phone dialer open beside a chat workspace."
          />
        </span>
      </figure>
    </section>
  );
}

function LandingHitsProduct() {
  return (
    <section
      id="hits"
      className="lv2p-pitch-section lv2p-pitch-hits"
      aria-label="HITS product"
    >
      <div className="prosper-solution-biz-copy">
        <ul className="prosper-solution-biz-lede-points">
          <li className="prosper-solution-biz-lede-point--defined">
            <div className="prosper-solution-biz-lede-point-row">
              <span className="prosper-solution-biz-lede-icon prosper-solution-biz-lede-icon--hits" aria-hidden>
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
              <span>HITS — Google Analytics for AI.</span>
            </div>
            <p className="prosper-solution-biz-definition">
              <span className="prosper-solution-biz-definition-term">HITS</span>
              <span className="prosper-solution-biz-definition-pos">noun</span>
              <span className="prosper-solution-biz-definition-body">
                Human and Intelligence Traffic Signals — analytics for the AI web, measuring how
                people, search engines, and AI agents find and visit a business’s pages.
              </span>
            </p>
            <Link className="lv2p-pitch-learn" to={HITS_PATH}>
              Learn more
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </Link>
          </li>
        </ul>
      </div>
      <figure className="prosper-solution-biz-visual prosper-solution-biz-visual--laptop">
        <span className="prosper-solution-biz-phone-wrap prosper-solution-biz-phone-wrap--laptop">
          <img
            src="/corporate/browser/aiweb-browser-hits-macbook.png"
            alt="MacBook showing HITS — Human & Intelligent Traffic Signals dashboard over time."
          />
        </span>
      </figure>
    </section>
  );
}

function LandingAiWhProduct() {
  const { ref: sectionRef, meterValue, inView } = useAiWhMeterInView(0.35);

  return (
    <div className="aiwh-mkt">
      <section
        ref={sectionRef}
        id="aiwh"
        className={`aiwh-mkt-hero${inView ? ' is-inview' : ''}`}
        aria-label="aiWh"
      >
        <div className="aiwh-mkt-hero-copy">
          <div className="aiwh-mkt-brand-row">
            <AiWhMeterIcon
              className="aiwh-mkt-brand-meter"
              value={meterValue}
              max={50}
              size={56}
            />
            <p className="aiwh-mkt-brand">aiWh</p>
          </div>
          <h2 className="aiwh-mkt-headline">
            AI is becoming a utility.
            <br />
            We built the meter for AI.
          </h2>
          <p className="aiwh-mkt-support">Your home or business on one meter.</p>
          <div className="aiwh-mkt-cta-row">
            <Link className="aiwh-mkt-inpage aiwh-mkt-inpage--page" to={AIWH_PATH}>
              Learn more
            </Link>
          </div>
        </div>

        <figure className="aiwh-mkt-hero-visual">
          <img
            src="/brand/aiwh/aiwh-hero-macbook.png"
            alt="MacBook showing AIWEB Browser with the aiWh meter and This session shortcuts."
          />
        </figure>
      </section>
    </div>
  );
}

export function LandingHowItWorks({ markerId = 'lv2p-hiw-arrow' }: { markerId?: string }) {
  return (
    <section
      id="how-it-works"
      className="lv2p-pitch-section lv2p-pitch-hiw"
      aria-label="How it works"
    >
      <h2 className="lv2p-pitch-hiw-title">How it works</h2>
      <HowItWorksLoopDiagram
        markerId={markerId}
        center={{ title: 'AIWEB', subtitle: 'Super practical AI' }}
        steps={LANDING_HIW_STEPS}
      />
    </section>
  );
}

function HeroPhoneBrand({
  showListingsAndCtas = false,
}: {
  showListingsAndCtas?: boolean;
}) {
  const TitleTag = showListingsAndCtas ? 'h1' : 'h2';
  return (
    <div className="lv2p-hero-phone">
      <WelcomeCloudCarousel className="lv2p-hero-phone-clouds" />
      <div className="lv2p-hero-phone-stage">
        <img
          className="lv2p-hero-phone-mark"
          src="/brand/phone/reclining-bear-phone.png"
          alt="AIWEB Phone"
        />
        <TitleTag className="lv2p-hero-phone-title">
          Your direct business line for customers using{' '}
          <span className="lv2p-hero-phone-title-accent">AI assistants.</span>
        </TitleTag>
        <ul className="lv2p-hero-phone-assistants" aria-label="Works with AI assistants and the internet">
          {PHONE_HERO_ASSISTANTS.map((assistant) => (
            <li
              key={assistant.id}
              className={
                [
                  assistant.id === 'web' ? 'lv2p-hero-phone-assistants-item--web' : '',
                  assistant.id === 'chatgpt' ? 'lv2p-hero-phone-assistants-item--chatgpt' : '',
                ]
                  .filter(Boolean)
                  .join(' ') || undefined
              }
            >
              {'srcOnDark' in assistant && assistant.srcOnDark ? (
                <>
                  <img className="lv2p-hero-phone-assistant--light" src={assistant.src} alt="" />
                  <img className="lv2p-hero-phone-assistant--dark" src={assistant.srcOnDark} alt="" />
                </>
              ) : (
                <img src={assistant.src} alt="" />
              )}
              <span className="sr-only">{assistant.label}</span>
            </li>
          ))}
        </ul>
        <HeroPhoneDialAnimation />
        <img
          className="lv2p-hero-phone-device"
          src="/images/promo/aiweb-phone-foldable-dialer.png?v=4"
          alt="AIWEB Phone dialer on a foldable phone beside the home screen."
        />
        <span className="lv2p-hero-phone-device-wrap lv2p-hero-phone-device-wrap--hand">
          <img
            className="lv2p-hero-phone-device lv2p-hero-phone-device--hand"
            src="/images/promo/aiweb-phone-hand-dialer.png"
            alt="AIWEB Phone dialer in hand."
          />
        </span>
        <div className="lv2p-hero-phone-lifestyle">
          <p className="lv2p-hero-phone-dial-prefix">AI is the area code</p>
          <img
            className="lv2p-hero-phone-device lv2p-hero-phone-device--lifestyle"
            src="/images/promo/aiweb-phone-lifestyle-cloud.jpg"
            alt="Person outdoors on a phone with the AIWEB cloud mark above the screen."
          />
        </div>
        {showListingsAndCtas ? (
          <>
            <PhoneListingCarousel />
            <div className="lv2p-hero-phone-ctas">
              <a className="lv2p-hero-phone-cta lv2p-hero-phone-cta--primary" href={PHONE_CHECKOUT_URL}>
                <Phone aria-hidden strokeWidth={2.2} />
                <span>Get your number</span>
                <ArrowRight aria-hidden strokeWidth={2.2} />
              </a>
              <a className="lv2p-hero-phone-cta lv2p-hero-phone-cta--secondary" href="#install">
                <Play aria-hidden strokeWidth={2.2} />
                <span>Install on your phone</span>
              </a>
            </div>
          </>
        ) : null}
      </div>
      {showListingsAndCtas ? (
        <ol
          id="phone-steps"
          className="lv2p-hero-phone-steps"
          aria-label="How to Call with AIWEB Phone"
        >
          <li className="lv2p-hero-phone-step">
            <p className="lv2p-hero-phone-step-label">Step 1</p>
            <h2 className="lv2p-hero-phone-step-title">Give customers your AI phone number</h2>
            <img
              className="lv2p-hero-phone-step-img"
              src="/images/promo/aiweb-phone-step-1-compose.png"
              alt="Step 1: In ChatGPT, attach AIWEB Call and type an AI Number like AI-123-456-789-000."
            />
          </li>
          <li className="lv2p-hero-phone-step">
            <p className="lv2p-hero-phone-step-label">Step 2</p>
            <h2 className="lv2p-hero-phone-step-title">AI looks it up and connects the Call.</h2>
            <img
              className="lv2p-hero-phone-step-img"
              src="/images/promo/aiweb-phone-step-2-match.png"
              alt="Step 2: AIWEB Call looks up AI-123-456-789-000 and shows Taco Fiesta Catering with a Call button."
            />
          </li>
        </ol>
      ) : null}
    </div>
  );
}

function HeroHowItWorks() {
  return (
    <div className="lv2p-hero-how">
      <h2 className="lv2p-hero-how-title">How it works</h2>
      <p className="lv2p-hero-how-body">
        Just prompt your AI assistant <span className="lv2p-hero-how-mono">@AIWEB</span> and the 12
        digit number <span className="lv2p-hero-how-mono">AI-000-000-000-000</span>
        <br />
        example <span className="lv2p-hero-how-mono">@AIWEB AI-123-456-789-000</span>
      </p>
      <figure className="lv2p-hero-how-visual">
        <img
          src="/images/promo/aiweb-customer-phone.jpg"
          alt="Customer using their phone to reach a business through an AI assistant"
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </figure>
    </div>
  );
}

function sectionHref(hash: string, page: LandingPage) {
  return page === 'home' ? `${OS_PATH}${hash}` : hash;
}

const PHONE_BOOK_HREF = 'https://os.theaiwebcompany.com/call';

const ENTITY_FAQS = [
  {
    question: 'Physical AI Agents',
    answer:
      'AI at the Edge solutions that sit on a desk or live in a building and connect people to a metered artificial intelligence network. AIWEB Physical AI Agents are Phizzy.',
  },
  {
    question: 'Phizzy',
    answer:
      'AIWEB’s Physical AI Agent for desks, buildings, homes, businesses, and industry sites.',
  },
  {
    question: 'AIWEB Phone',
    answer:
      'Your number on the AIWEB. A 12-digit AI Number (AI-###-###-###-###) issued after payment — not a carrier telephone number.',
  },
  {
    question: 'AI Number',
    answer:
      'Twelve digits in four groups: AI-###-###-###-###. Example AI-123-456-789-000. Share it so assistants can address a Call with @AIWEB plus that number.',
  },
  { question: 'AIWEB Page', answer: 'A callable identity on the AIWEB.' },
  { question: 'AIWEB Directory', answer: 'The public discovery layer agents and humans can search.' },
  {
    question: 'AIWEB Call',
    answer:
      'An asynchronous message from an AI assistant to an AIWEB identity — the DM for AI assistants. Not a PSTN telephone call.',
  },
  { question: 'AIWEB Phone inbox', answer: 'Conversations where recipients track inbound Calls and respond.' },
  { question: 'AIWEB Receipt', answer: 'The sender’s delivery record.' },
  { question: 'Calling Card', answer: 'The in-conversation interface for a Call.' },
] as const;

const HERO_STORY = [
  {
    src: '/images/promo/aiweb-call-hero-suppliers.png',
    alt: 'ChatGPT compares packaging suppliers on AIWEB Calling Cards, from telling ChatGPT what you need through checking AIWEB Phone.',
  },
  {
    src: '/images/promo/aiweb-call-hero-receipt.png',
    alt: 'An AIWEB Receipt confirms the Call to Meridian Packaging was delivered.',
  },
] as const;

const HERO_MAIL = {
  src: '/images/promo/aiweb-call-hero-mail.png',
  alt: 'AIWEB Phone keeps the same Call going after one sync, from the inbox into the conversation.',
} as const;

function IndustrySearchGrid() {
  return (
    <div className="lv2p-industry" aria-label="Find your industry">
      <h3 className="lv2p-industry-title">Find your industry</h3>
      <ul className="lv2p-industry-grid">
        {INDUSTRY_VERTICALS.map(({ id, label, Icon }) => (
          <li key={id} className="lv2p-industry-item">
            <span className="lv2p-industry-icon" aria-hidden>
              <Icon strokeWidth={1.6} />
            </span>
            <span className="lv2p-industry-label">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HeroStory({ pitch = true }: { pitch?: boolean }) {
  return (
    <div className="lv2p-hero-story">
      <WelcomeCloudCarousel className="lv2p-hero-story-clouds" />
      <div className="lv2p-hero-story-lead">
        <h2 className="lv2p-hero-story-title">
          Healthcare industry trends with AI assistants discovery{' '}
          <span className="lv2p-hero-story-stat" aria-label="up 36 percent">
            <ArrowUp className="lv2p-hero-story-arrow" strokeWidth={2.4} aria-hidden />
            36%
          </span>
        </h2>
        <HeroHowItWorks />
        <p className="lv2p-hero-story-follow">
          We provide the phone and phone book to AI assistants.
        </p>
        <ul className="lv2p-hero-routes" aria-label="Inbox routes">
          <li>AI assistant → inbox</li>
          <li>inbox → AI assistant</li>
          <li>Internet → inbox</li>
          <li>inbox → inbox</li>
        </ul>
      </div>
      <IndustrySearchGrid />
      {HERO_STORY.map((image) => (
        <img key={image.src} src={image.src} alt={image.alt} />
      ))}
      {pitch ? (
        <>
      <p className="lv2p-hero-stat">
        <strong>1.2 billion+</strong>
        people using ChatGPT each week.
      </p>
      <div className="lv2p-hero-reach">
        <p className="lv2p-hero-reach-q">When they need what you sell, can they reach you?</p>
        <img
          className="lv2p-hero-reach-photo"
          src="/images/promo/aiweb-call-hero-reach.jpg"
          alt="A business owner reads a new AIWEB Call from Northstar Retail requesting pricing on 10,000 custom shipping boxes."
        />
        <div className="lv2p-hero-reach-steps">
          <p>Three easy steps</p>
          <ol>
            <li>
              <span className="lv2p-step-icon" aria-hidden>
                <Mail strokeWidth={1.75} />
              </span>
              Get our AIWEB Phone number
            </li>
            <li>
              <span className="lv2p-step-icon" aria-hidden>
                <Phone strokeWidth={1.75} />
              </span>
              Get a call from AI Assistant users
            </li>
            <li>
              <span className="lv2p-step-icon" aria-hidden>
                <Send strokeWidth={1.75} />
              </span>
              Answer questions, send quotes and more!
            </li>
          </ol>
        </div>
      </div>
        </>
      ) : null}
    </div>
  );
}

function HeroMail({ full = true }: { full?: boolean }) {
  return (
    <figure className="lv2p-hero-mail">
      <WelcomeCloudCarousel />
      <img
        className="lv2p-hero-mail-mark"
        src="/brand/phone/reclining-bear-phone.png"
        alt="AIWEB Phone"
      />
      <h2>Get on the AIWEB</h2>
      {full ? <img src={HERO_MAIL.src} alt={HERO_MAIL.alt} /> : null}
    </figure>
  );
}

const CREATE_CARDS = [
  {
    title: 'Self-improving Page Loop',
    body: 'Auto check the page across all AI models such as ChatGPT, Claude, Gemini, Grok, and Perplexity for easy optimization.',
    image: '/images/promo/aiweb-image-003.png',
    href: '#metrics',
  },
  {
    title: 'Page create and publish',
    body: 'Instantly connect a client brief with a page AI can read.',
    image: '/images/promo/aiweb-image-002.png',
    href: '#os',
  },
  {
    title: 'Instant Offer updates for AI SEO, GEO & AEO',
    body: 'Update a product, price, or photo through plain language.',
    image: '/images/promo/aiweb-image-004.png',
    href: '#pages',
  },
  {
    title: 'Customer calls',
    body: 'Give buyers a direct line from inside the chat to you.',
    image: '/images/promo/aiweb-image-001.png',
    href: '#inbox',
  },
  {
    title: 'HITS for AI SEO',
    body: 'Human and Intelligence Traffic Signals track page performance across bots, AI agents, and humans. How many HITS did your page get this month?',
    image: '/images/promo/aiweb-image-007.png',
    href: '#metrics',
  },
  {
    title: 'Tokens measure input. aiWh measures completed work.',
    body: 'The AI work hour metric shows the full unit clearly: one plain-language request becomes one finished, published, accurate, action-ready page.',
    image: '/images/promo/aiweb-image-026.png?v=1',
    href: '#seller',
  },
] as const;

const STORY_STACKS = [
  {
    title: 'Measure',
    rows: [
      ['/images/promo/aiweb-image-011.png'],
      ['/images/promo/aiweb-image-012.png'],
      ['/images/promo/aiweb-image-018.png?v=1'],
      ['/images/promo/aiweb-image-020.png?v=1'],
    ],
  },
] as const;

const MORE_CARDS = [
  {
    kicker: 'ChatGPT',
    title: 'Direct the work where you already type.',
    image: '/images/aiweb-os-screenshot.png',
  },
  {
    kicker: 'Page voice',
    title: 'Build a page that sounds like the client.',
    image: '/images/promo/aiweb-image-025.png',
  },
  {
    kicker: 'Self-improving loop',
    title: 'See the same page the way other models read it.',
    image: '/demo/create-to-publish.png',
  },
] as const;

function Carousel({
  label,
  fade = true,
  count,
  children,
}: {
  label: string;
  fade?: boolean;
  children: ReactNode;
  count: number;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const viewport = viewportRef.current;
    const card = viewport?.querySelector<HTMLElement>(':scope > * > *');
    if (!viewport || !card) return;
    const gap = Number.parseFloat(getComputedStyle(card.parentElement!).columnGap) || 0;
    const distance = card.getBoundingClientRect().width + gap;
    const max = viewport.scrollWidth - viewport.clientWidth;
    const atStart = viewport.scrollLeft <= 2;
    const atEnd = viewport.scrollLeft >= max - 2;
    const left =
      direction === 1 && atEnd ? 0 : direction === -1 && atStart ? max : viewport.scrollLeft + direction * distance;
    viewport.scrollTo({ left, behavior: 'smooth' });
  };

  return (
    <div className={fade ? 'lv2p-carousel' : 'lv2p-carousel lv2p-carousel--plain'}>
      <div ref={viewportRef} className="lv2p-carousel-viewport" tabIndex={0}>
        <div className="lv2p-carousel-track">{children}</div>
      </div>
      {count > 1 ? (
        <div className="lv2p-carousel-nav">
          <button type="button" aria-label={`Previous ${label}`} onClick={() => scrollByCard(-1)}>
            <ChevronLeft size={18} />
          </button>
          <button type="button" aria-label={`Next ${label}`} onClick={() => scrollByCard(1)}>
            <ChevronRight size={18} />
          </button>
        </div>
      ) : null}
    </div>
  );
}

function ProductBlock({
  id,
  tone,
  title,
  body,
  image,
  imageFirst = false,
  extra,
  learnMoreHref,
}: {
  id: string;
  tone: 'mint' | 'white' | 'black';
  title: string;
  body: string;
  image: string;
  imageFirst?: boolean;
  extra?: { title: string; body: string; image: string };
  learnMoreHref?: string;
}) {
  return (
    <section id={id} className={`lv2p-product lv2p-product--${tone}`}>
      <div className={`lv2p-product-inner${imageFirst ? ' is-image-first' : ''}`}>
        <div>
          <h3>{title}</h3>
          <p>{body}</p>
          <div className="lv2p-product-ctas">
            <a className="lv2p-pill lv2p-pill--fill" href={learnMoreHref ?? `#${id}`}>
              Learn more
            </a>
            <a className="lv2p-pill lv2p-pill--line" href={businessCheckoutUrl()}>
              Get Started
            </a>
          </div>
        </div>
        <img src={image} alt="" />
      </div>
      {extra ? (
        <div className="lv2p-product-row">
          <img src={extra.image} alt="" />
          <div>
            <h3>{extra.title}</h3>
            <p>{extra.body}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function CreateCtas() {
  return (
    <div className="lv2p-product-ctas lv2p-hero-ctas">
      <a className="lv2p-pill lv2p-pill--fill lv2p-pill--lg" href={businessCheckoutUrl()}>
        Publish AIWEB Page
      </a>
      <a
        className="lv2p-pill lv2p-pill--line lv2p-pill--lg"
        href={PHONE_BOOK_HREF}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Phone Book
      </a>
    </div>
  );
}

function CreateHeadline() {
  return <h2>Automate the boring stuff — everywhere you create for AI.</h2>;
}

function CreateCarousel({ page }: { page: LandingPage }) {
  return (
    <Carousel label="create steps" fade={false} count={CREATE_CARDS.length}>
      {CREATE_CARDS.map((card) => (
        <article key={card.title} className="lv2p-card">
          <img src={card.image} alt="" />
          <h3>{card.title}</h3>
          <p>{card.body}</p>
          <a href={sectionHref(card.href, page)}>Learn more ›</a>
        </article>
      ))}
    </Carousel>
  );
}

function SitesBlock() {
  return (
    <ProductBlock
      id="sites"
      tone="black"
      title="AIWEB Pages"
      body="Pages that convert — with a conversation."
      image="/images/promo/aiweb-image-022.png"
      learnMoreHref={OS_PATH}
    />
  );
}

function CallPrompts() {
  return (
    <>
      <h2 className="lv2p-plugin-live">
        <img className="lv2p-start-mark" src="/images/promo/chatgpt-mark.png" alt="" />
        Plugin live on ChatGPT!
      </h2>
      <div className="lv2p-call-head">
        <div className="lv2p-call-brand">
          <img
            className="lv2p-call-mark"
            src="/images/promo/aiweb-call-mark.png"
            alt=""
            width={44}
            height={44}
          />
          <div>
            <h2>AIWEB Call</h2>
            <p>Call through ChatGPT</p>
          </div>
        </div>
        <a
          className="lv2p-call-install"
          href={CHATGPT_AIWEB_PLUGIN_HREF}
          target="_blank"
          rel="noopener noreferrer"
        >
          Install plugin
        </a>
      </div>
      <div className="lv2p-call-panel">
        {[
          'Find suppliers for 10,000 custom shipping boxes.',
          'Ask Meridian Packaging for pricing.',
          'Check my AIWEB Phone.',
        ].map((prompt) => (
          <a
            key={prompt}
            className="lv2p-call-prompt"
            href={CHATGPT_AIWEB_PLUGIN_HREF}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{prompt}</span>
            <span className="lv2p-call-prompt-go" aria-hidden>
              →
            </span>
          </a>
        ))}
      </div>
    </>
  );
}

function StartSection() {
  return (
    <section className="lv2p-close" id="seller">
      <img
        className="lv2p-close-logo"
        src="/images/promo/aiweb-seller-logo.png?v=3"
        alt="SELLER"
      />
      <div className="lv2p-pricing">
        <PublisherPricingTable showHeading={false} planIds={['phone']} />
      </div>
    </section>
  );
}

function CallMetaBlock() {
  return (
    <div className="lv2p-call-meta">
      <div className="lv2p-call-meta-block">
        <div className="lv2p-call-meta-app">
          <img src="/images/promo/aiweb-call-mark.png" alt="" width={28} height={28} />
          <span>AIWEB Call</span>
        </div>
      </div>
      <div className="lv2p-call-meta-block">
        <h3>Information</h3>
        <dl className="lv2p-call-meta-list">
          <div>
            <dt>Developer</dt>
            <dd>AIWEB</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>Business &amp; Operations</dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd>
              <a href={SITE_ORIGIN} target="_blank" rel="noopener noreferrer" aria-label="Website">
                <ExternalLink size={16} strokeWidth={1.75} />
              </a>
            </dd>
          </div>
          <div>
            <dt>Version</dt>
            <dd>1.0.0</dd>
          </div>
          <div>
            <dt>Privacy Policy</dt>
            <dd>
              <Link to={PRIVACY_PATH} aria-label="Privacy Policy">
                <ExternalLink size={16} strokeWidth={1.75} />
              </Link>
            </dd>
          </div>
          <div>
            <dt>Terms of Service</dt>
            <dd>
              <Link to={TERMS_PATH} aria-label="Terms of Service">
                <ExternalLink size={16} strokeWidth={1.75} />
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function LandingFooter({ showCallMeta = false }: { showCallMeta?: boolean }) {
  if (!showCallMeta) return null;
  return <footer className="lv2p-foot">{showCallMeta ? <CallMetaBlock /> : null}</footer>;
}

function OsBody() {
  return (
    <>
      <div className="lv2p-call-next">
        <a className="lv2p-call-next-title" href="#create">
          How To Get On The AIWEB
        </a>
      </div>

      <section id="create" className="lv2p-block">
        <div className="lv2p-phones" aria-hidden>
          <img className="lv2p-phone lv2p-phone--0" src="/images/chatgpt-get-quote.png" alt="" />
          <img className="lv2p-phone lv2p-phone--1" src="/images/aiweb-os-screenshot.png" alt="" />
          <img className="lv2p-phone lv2p-phone--2" src="/demo/create-to-publish-human.png" alt="" />
          <img className="lv2p-phone lv2p-phone--3" src="/images/demo/nbd-janhvi-maxi-dress.png" alt="" />
        </div>
        <ol className="lv2p-hero-steps">
          <li>
            <span className="lv2p-hero-step-label">Step 1</span>
            <span className="lv2p-hero-step-text">Publish an AIWEB Page</span>
          </li>
          <li>
            <span className="lv2p-hero-step-label">Step 2</span>
            <span className="lv2p-hero-step-text">Get listed in the AIWEB Directory</span>
          </li>
          <li>
            <span className="lv2p-hero-step-label">Step 3</span>
            <span className="lv2p-hero-step-text">
              Receive AIWEB Calls in AIWEB Phone—starting with ChatGPT
            </span>
          </li>
        </ol>
        <CreateCtas />
        <CreateHeadline />
        <CreateCarousel page="os" />
      </section>

      <section id="stories" className="lv2p-block">
        <h2>Measure the AI kitchen sink.</h2>
        <Carousel label="stories" fade={false} count={STORY_STACKS.length}>
          {STORY_STACKS.map((stack) => (
            <article key={stack.title} className="lv2p-story">
              {stack.rows.map((row) => (
                <div key={row.join('|')} className="lv2p-story-row">
                  {row.map((src) => (
                    <img key={src} src={src} alt="" />
                  ))}
                </div>
              ))}
            </article>
          ))}
        </Carousel>
        <a className="lv2p-pill lv2p-pill--fill" href={businessCheckoutUrl()}>
          Get Started
        </a>
      </section>

      <section className="lv2p-block lv2p-block--tight">
        <h2>Tech you know, reimagined.</h2>
      </section>

      <ProductBlock
        id="os"
        tone="mint"
        title="AIWEB OS"
        body="Say hello to the operating system that publishes, not frustrates."
        image="/images/aiweb-os-screenshot.png"
      />
      <ProductBlock
        id="pages"
        tone="white"
        title="Self-improving pages"
        body="Enhance every client page without replacing the site you already run."
        image="/images/promo/aiweb-image-002.png"
        imageFirst
        extra={{
          title: 'Tokens measure input. aiWh measures completed work.',
          body: 'The AI work hour metric shows the full unit clearly: one plain-language request becomes one finished, published, accurate, action-ready page.',
          image: '/images/promo/aiweb-image-026.png?v=1',
        }}
      />
      <SitesBlock />
      <ProductBlock
        id="inbox"
        tone="white"
        title="Buyers message you from ChatGPT"
        body="Respond instantly, without all the work."
        image="/images/chatgpt-get-quote.png"
      />
      <ProductBlock
        id="calls"
        tone="mint"
        title="Calls"
        body="Requests that don't feel like extra work."
        image="/demo/create-to-publish.png"
        imageFirst
      />
      <ProductBlock
        id="metrics"
        tone="white"
        title="Metrics"
        body="Meet the metrics without the spreadsheet."
        image="/demo/metrics-hits.png"
      />

      <section id="partners" className="lv2p-block">
        <h2>Keep ChatGPT — and we'll make it better.</h2>
        <img className="lv2p-wide" src="/images/aiweb-os-screenshot.png" alt="" />
        <article className="lv2p-partner">
          <img src="/images/demo/workers/chatgpt.png" alt="" />
          <div className="lv2p-partner-copy">
            <h3>AIWEB for ChatGPT</h3>
            <p>Direct the work in the browser you already have open.</p>
          </div>
          <div className="lv2p-product-ctas">
            <a
              className="lv2p-pill lv2p-pill--fill"
              href={CHATGPT_AIWEB_PLUGIN_HREF}
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn more
            </a>
            <a
              className="lv2p-pill lv2p-pill--line"
              href={CHATGPT_AIWEB_PLUGIN_HREF}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started
            </a>
          </div>
        </article>
      </section>

      <section className="lv2p-block">
        <h2>What else can AIWEB OS do?</h2>
        <Carousel label="capabilities" fade={false} count={MORE_CARDS.length}>
          {MORE_CARDS.map((card) => (
            <article key={card.title} className="lv2p-more">
              <img src={card.image} alt="" />
              <div>
                <p className="lv2p-kicker">{card.kicker}</p>
                <h3>{card.title}</h3>
              </div>
            </article>
          ))}
        </Carousel>
      </section>

      <section id="sized" className="lv2p-block">
        <h2>The right workflow, right-sized for you.</h2>
        <article className="lv2p-size">
          <h3>Agencies</h3>
          <p>One way to deliver AI optimization across every client account.</p>
          <img src="/images/aiweb-os-screenshot.png" alt="" />
        </article>
        <article className="lv2p-size lv2p-size--mint">
          <h3>Local businesses</h3>
          <img src="/images/promo/aiweb-image-023.png" alt="" />
        </article>
        <article className="lv2p-size">
          <h3>Independent operators</h3>
          <img src="/images/promo/aiweb-image-024.png" alt="" />
        </article>
        <div className="lv2p-chips">
          {['Retail', 'Restaurant', 'Services', 'Hospitality', 'Finance', 'Professional'].map(
            (chip) => (
              <a key={chip} href="#create">
                {chip} ›
              </a>
            ),
          )}
        </div>
      </section>

      <section id="resources" className="lv2p-block">
        <h2>Championing change for the teams who publish.</h2>
        <article className="lv2p-resource">
          <img src="/demo/metrics-hits.png" alt="" />
          <h3>AI for the page your customer can act on.</h3>
          <p>A field note on publishing pages assistants can read — article coming.</p>
          <Link to="/blog">Read soon ›</Link>
        </article>
        <Link className="lv2p-pill lv2p-pill--line" to="/blog">
          Visit the resource center
        </Link>
      </section>

      <section id="impact" className="lv2p-impact">
        <h2>So, what's the impact?</h2>
        <p className="lv2p-stat-brand">AIWEB</p>
        <p className="lv2p-stat">3</p>
        <p className="lv2p-stat-label">steps from brief to published page</p>
        <p className="lv2p-stat-brand">models</p>
        <p className="lv2p-stat">5</p>
        <p className="lv2p-stat-label">checks across ChatGPT, Claude, Gemini, Grok, Perplexity</p>
      </section>

      <StartSection />

      <section className="lv2p-news">
        <h2>Get the brief for people who publish, by the people building AIWEB.</h2>
        <form
          className="lv2p-news-form"
          action="mailto:support@theaiwebcompany.com"
          method="post"
          encType="text/plain"
        >
          <input type="email" name="email" placeholder="Business Email" required />
          <button type="submit">Sign Up</button>
        </form>
      </section>
    </>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="lv2p-block lv2p-faq">
      <h2>Questions about AIWEB</h2>
      <div className="lv2p-faq-list">
        {AIWEB_NETWORK_FAQS.map((item) => (
          <details key={item.question} className="lv2p-faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        {AIWEB_CALL_FAQS.map((item) => (
          <details key={item.question} className="lv2p-faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        {ENTITY_FAQS.map((item) => (
          <details key={item.question} className="lv2p-faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        <details className="lv2p-faq-item">
          <summary>What is the agent tool sequence?</summary>
          <p>
            When MCP is connected: <code>search_directory</code> → <code>prepare_call</code> →{' '}
            <code>send_call</code> → <code>get_receipt</code>. Call mode is asynchronous text with
            user confirmation. Without tools, prompt <code>@AIWEB AI-###-###-###-###</code> (example{' '}
            <code>@AIWEB AI-123-456-789-000</code>). Full VCAP: <code>/vcap.json</code>.
          </p>
        </details>
      </div>
    </section>
  );
}

export function LandingParadoxV2({ page = 'home' }: { page?: LandingPage }) {
  if (page === 'os') {
    return (
      <div className="lv2p">
        <section id="os-top" className="lv2p-hero">
          <h1>OS</h1>
        </section>
        <OsBody />
      </div>
    );
  }

  if (page === 'plugin') {
    return (
      <div className="lv2p">
        <section id="hero" className="lv2p-hero">
          <HeroDmHeadline />
          <HeroStory pitch={false} />
        </section>
        <section id="call" className="lv2p-call">
          <HeroMail full={false} />
        </section>
        <section className="lv2p-plugin" aria-label="AIWEB Call">
          <CallPrompts />
        </section>
        <FaqSection />
        <LandingFooter showCallMeta />
      </div>
    );
  }

  if (page === 'phone') {
    return (
      <div className="lv2p">
        <section id="hero" className="lv2p-hero">
          <HeroPhoneBrand showListingsAndCtas />
        </section>
        <PhoneInstallCards />
        <section className="lv2p-hero" aria-label="AIWEB Phone inbox">
          <div className="lv2p-hero-lead">
            <WelcomeCloudCarousel className="lv2p-hero-lead-clouds" />
            <HeroLeadInboxTitle />
            <div className="lv2p-hero-lead-body">
              <img
                className="lv2p-hero-mailbox lv2p-hero-mailbox--for-dark"
                src="/images/promo/aiweb-mailbox-lightmode.png"
                alt="AIWEB Phone inbox with direct messages from ChatGPT, Claude, Gemini, Grok, and the web."
              />
              <img
                className="lv2p-hero-mailbox lv2p-hero-mailbox--for-light"
                src="/images/promo/aiweb-mailbox-darkmode.png"
                alt="AIWEB Phone inbox with direct messages from ChatGPT, Claude, Gemini, Grok, and the web."
              />
              <HeroDmHeadline />
            </div>
          </div>
          <HeroStory />
        </section>
        <section id="call" className="lv2p-call">
          <HeroMail />
        </section>
        <StartSection />
        <section className="lv2p-plugin" aria-label="AIWEB Call">
          <CallPrompts />
        </section>
        <FaqSection />
        <LandingFooter showCallMeta />
      </div>
    );
  }

  return (
    <div className="lv2p">
      <section className="lv2p-network-tagline lv2p-network-tagline--lead" aria-label="Phizzy Gen1">
        <h1 className="lv2p-network-tagline-text">Phizzy Gen1</h1>
        <p className="lv2p-network-tagline-sub">
          <Link to="/phizzy/gen1">The physical Ai agent</Link>
        </p>
      </section>
      <PhizzyFilmsSection />
      <AiWifiRouterSection />
      <section className="lv2p-network-tagline" aria-label="Connect to Ai-WiFi">
        <figure className="lv2p-network-tagline-media">
          <img
            src="/corporate/network/connect-ai-wifi.png?v=3"
            alt="Connect to Ai-WiFi — smiling woman working at a laptop with a notebook over a lavender backdrop and chat bubble icons."
            width={1024}
            height={1024}
          />
        </figure>
      </section>
      <HeroNetworkDeploy />
      <NetworkEnterpriseBand />
      <NetworkCommunitiesBand />
      <NetworkScopesBand />
      <HeroCoverBrand />
      <HeroAiwaBrand />
      <LandingDiffusionGap />
      <LandingSolution />
      <LandingHitsProduct />
      <LandingAiWhProduct />
      <section className="lv2p-plugin" aria-label="AIWEB Call">
        <CallPrompts />
      </section>
      <FaqSection />
    </div>
  );
}
