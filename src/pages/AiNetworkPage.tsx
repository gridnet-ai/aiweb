import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { NetworkCoverageMap } from '@/components/corp/NetworkCoverageMap';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import {
  AIWA_PATH,
  AIWEB_NETWORK_PATH,
  BROWSER_PATH,
  HOME_PATH,
} from '@/lib/corpSiteRoutes';
import { AIWEB_NETWORK_FAQS } from '@/lib/siteSeo';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

const SCOPES = [
  {
    id: 'lan',
    title: 'AI-LAN',
    place: 'Building / Campus',
    scope: 'Local network scope',
    pool: 'Below 1M aiWh (sizing guideline)',
  },
  {
    id: 'man',
    title: 'AI-MAN',
    place: 'District / City',
    scope: 'Metropolitan network scope',
    pool: '1M–50M aiWh (sizing guideline)',
  },
  {
    id: 'wan',
    title: 'AI-WAN',
    place: 'Connected network',
    scope: 'Wide-area network scope',
    pool: 'Above 50M aiWh (sizing guideline)',
  },
] as const;

const AIWEB_CONTACT_HREF =
  'mailto:support@theaiwebcompany.com' +
  '?subject=' +
  encodeURIComponent('AIWEB network inquiry') +
  '&body=' +
  encodeURIComponent(
    [
      'Hello,',
      '',
      'I’m interested in deploying a managed AI network with AIWEB.',
      '',
      'Organization / city:',
      'Network scope (AI-LAN / AI-MAN / AI-WAN):',
      'Goals:',
      '',
      'Thanks,',
    ].join('\n'),
  );

export function AiNetworkPage() {
  const { isDark } = useLandingTheme();

  useMarketingPageSeo({
    title: 'AIWEB for Communities & Government | Street-Smart AI for Your City',
    description:
      'Street-smart AI for the place you call home. AIWEB deploys Super Practical managed AI networks for cities, districts, and communities—San Antonio node live, metered in aiWh.',
    canonicalPath: AIWEB_NETWORK_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="ain-mkt">
        <section id="coverage" className="ain-mkt-hero" aria-label="AIWEB coverage">
          <div className="ain-mkt-hero-copy">
            <h1 className="ain-mkt-headline">
              We deploy{' '}
              <span className="ain-mkt-headline-mark">Super Practical</span> managed AI networks
              for cities and enterprises.
            </h1>
            <p className="ain-mkt-support">
              Built for government and business, and for the people and communities they serve.
              AIWEB is an independent company—not a government service.
            </p>
            <p className="ain-mkt-support">
              <Link to={`${HOME_PATH}#enterprise`}>Enterprise</Link>
              {' · '}
              <Link to={AIWA_PATH}>AIWEB App</Link>
              {' · '}
              <Link to={`${HOME_PATH}#faq`}>FAQ</Link>
            </p>
          </div>
          <div className="ain-mkt-hero-map">
            <p className="ain-mkt-map-legend" aria-hidden>
              <span className="ain-mkt-map-legend-dot" />
              San Antonio live
            </p>
            <NetworkCoverageMap showDesktopDetail={false} />
          </div>
        </section>

        <section
          id="enterprise"
          className="ain-mkt-band ain-mkt-band--split"
          aria-label="For enterprise"
        >
          <div className="ain-mkt-band-copy">
            <p className="ain-mkt-band-eyebrow">For enterprise</p>
            <h2 className="ain-mkt-band-title">Your AI network, built around your business.</h2>
            <ul className="ain-mkt-tags">
              <li>Your workflows</li>
              <li>Managed operations</li>
              <li>Metered AI use</li>
            </ul>
            <Link className="ain-mkt-band-cta" to={AIWA_PATH}>
              Explore the AIWEB App
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </Link>
          </div>
          <figure className="ain-mkt-band-media">
            <img
              src="/corporate/network/people-enterprise.jpg"
              alt="A diverse team collaborating around a laptop in a bright office."
            />
          </figure>
        </section>

        <section
          id="cities"
          className="ain-mkt-band ain-mkt-band--split ain-mkt-band--flip"
          aria-label="For cities"
        >
          <div className="ain-mkt-band-copy">
            <p className="ain-mkt-band-eyebrow">For Communities &amp; Gov</p>
            <h2 className="ain-mkt-band-title">Street-smart AI for the place you call home.</h2>
            <p className="ain-mkt-band-body">
              Stand up local knowledge, resilient civic capacity, and networks that improve as your
              community uses them — from districts to connected cities.
            </p>
            <ul className="ain-mkt-tags">
              <li>Local knowledge</li>
              <li>Resilience first</li>
              <li>Built to improve</li>
            </ul>
            <a className="ain-mkt-band-cta" href="#scale">
              Explore a city network
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </a>
          </div>
          <figure className="ain-mkt-band-media">
            <img
              src="/corporate/network/people-community.jpg"
              alt="Families and neighbors gathered around a phone in a bright community space."
            />
          </figure>
        </section>

        <section id="products" className="ain-mkt-products" aria-label="Meet AIWEB">
          <div className="ain-mkt-products-inner">
            <p className="ain-mkt-band-eyebrow">Meet AIWEB</p>
            <h2 className="ain-mkt-products-title">AI for work. AI for the web.</h2>
            <ul className="ain-mkt-product-grid">
              <li className="ain-mkt-product-card">
                <span className="ain-mkt-product-icon ain-mkt-product-icon--media" aria-hidden>
                  <img
                    src="/corporate/aiwa/aiwa-phones.png"
                    alt=""
                  />
                </span>
                <h3 className="ain-mkt-product-name">AI WEB APP</h3>
                <p className="ain-mkt-product-detail">
                  Your everyday place to ask, create, and work with AI.
                </p>
                <Link className="ain-mkt-product-link" to={AIWA_PATH}>
                  Explore
                  <ArrowRight size={15} strokeWidth={2.25} aria-hidden />
                </Link>
              </li>
              <li className="ain-mkt-product-card">
                <span className="ain-mkt-product-icon ain-mkt-product-icon--media" aria-hidden>
                  <img
                    src="/corporate/browser/aiweb-browser-discover-macbook.png"
                    alt=""
                  />
                </span>
                <h3 className="ain-mkt-product-name">AIWEB Browser</h3>
                <p className="ain-mkt-product-detail">
                  A browser for people and agents to find and use the AI web.
                </p>
                <Link className="ain-mkt-product-link" to={BROWSER_PATH}>
                  Explore
                  <ArrowRight size={15} strokeWidth={2.25} aria-hidden />
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section id="scale" className="ain-mkt-scale" aria-label="One network, any scale">
          <div className="ain-mkt-scale-inner">
            <p className="ain-mkt-band-eyebrow">One network, any scale</p>
            <h2 className="ain-mkt-scale-title">From one campus to connected cities.</h2>
            <ul className="ain-mkt-scale-grid">
              {SCOPES.map((item) => (
                <li key={item.id} className="ain-mkt-scale-card">
                  <span className="ain-mkt-scale-icon" aria-hidden>
                    <Building2 size={18} strokeWidth={2} />
                  </span>
                  <h3 className="ain-mkt-scale-name">{item.title}</h3>
                  <p className="ain-mkt-scale-place">{item.place}</p>
                  <p className="ain-mkt-scale-scope">{item.scope}</p>
                  <p className="ain-mkt-scale-pool">{item.pool}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="network-faq" className="ain-mkt-faq" aria-label="AIWEB network questions">
          <div className="ain-mkt-faq-inner">
            <p className="ain-mkt-band-eyebrow">Questions</p>
            <h2 className="ain-mkt-scale-title">AIWEB networks, answered</h2>
            <div className="ain-mkt-faq-list">
              {AIWEB_NETWORK_FAQS.map((item) => (
                <details key={item.question} className="ain-mkt-faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="ain-mkt-close" aria-label="Get started">
          <h2 className="ain-mkt-close-title">Let’s bring your AI network online.</h2>
          <p className="ain-mkt-close-body">
            Explore managed AI infrastructure for your organization and the people it serves.
          </p>
          <a className="ain-mkt-close-primary" href={AIWEB_CONTACT_HREF}>
            Contact us
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
          </a>
        </section>
      </main>
    </div>
  );
}
