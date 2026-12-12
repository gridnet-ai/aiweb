import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe2, Smartphone } from 'lucide-react';
import { AiWhMeterIcon } from '@/components/corp/AiWhMeterIcon';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { NetworkCoverageMap } from '@/components/corp/NetworkCoverageMap';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import {
  AIWEB_NETWORK_PATH,
  AIWH_PATH,
  BROWSER_PATH,
  PHONE_PATH,
} from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

const SCOPES = [
  {
    id: 'lan',
    title: 'AI-LAN',
    place: 'Building / Campus',
    scope: 'Local network scope',
    pool: 'Below 1M aiWh',
  },
  {
    id: 'man',
    title: 'AI-MAN',
    place: 'District / City',
    scope: 'Metropolitan network scope',
    pool: '1M–50M aiWh',
  },
  {
    id: 'wan',
    title: 'AI-WAN',
    place: 'Connected network',
    scope: 'Wide-area network scope',
    pool: 'Above 50M aiWh',
  },
] as const;

type Audience = 'enterprise' | 'cities';

export function AiNetworkPage() {
  const { isDark } = useLandingTheme();
  const [audience, setAudience] = useState<Audience>('enterprise');

  useMarketingPageSeo({
    title: 'AIWEB — managed AI networks',
    description:
      'AIWEB deploys managed AI networks for cities and enterprises — coverage you can see, capacity measured in aiWh, with Phone and Browser for the people who use it.',
    canonicalPath: AIWEB_NETWORK_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="ain-mkt">
        <nav className="ain-mkt-subnav" aria-label="AIWEB network">
          <div className="ain-mkt-subnav-inner">
            <a className="ain-mkt-subnav-link" href="#enterprise">
              Enterprise
            </a>
            <a className="ain-mkt-subnav-link" href="#cities">
              Cities
            </a>
            <a className="ain-mkt-subnav-link" href="#products">
              Products
            </a>
            <a className="ain-mkt-subnav-live" href="#coverage">
              Live coverage
            </a>
          </div>
        </nav>

        <section id="coverage" className="ain-mkt-hero" aria-label="AIWEB coverage">
          <div className="ain-mkt-hero-copy">
            <h1 className="ain-mkt-headline">
              We deploy managed AI networks for cities and enterprises.
            </h1>
            <p className="ain-mkt-support">
              Built for government and business, and for the people and communities they serve.
            </p>
            <div className="ain-mkt-audience" role="group" aria-label="Audience">
              <button
                type="button"
                className={`ain-mkt-audience-btn${audience === 'enterprise' ? ' is-active' : ''}`}
                aria-pressed={audience === 'enterprise'}
                onClick={() => {
                  setAudience('enterprise');
                  document.getElementById('enterprise')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                For enterprise
              </button>
              <button
                type="button"
                className={`ain-mkt-audience-btn${audience === 'cities' ? ' is-active' : ''}`}
                aria-pressed={audience === 'cities'}
                onClick={() => {
                  setAudience('cities');
                  document.getElementById('cities')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                For cities
              </button>
            </div>
          </div>
          <div className="ain-mkt-hero-map">
            <p className="ain-mkt-map-legend" aria-hidden>
              <span className="ain-mkt-map-legend-dot" />
              AIWEB Node Live
            </p>
            <NetworkCoverageMap showDesktopDetail={false} />
          </div>
        </section>

        <section className="ain-mkt-utility" aria-label="aiWh">
          <div className="ain-mkt-utility-inner">
            <div className="ain-mkt-utility-lead">
              <AiWhMeterIcon className="ain-mkt-utility-meter" value={26} max={50} size={28} />
              <p className="ain-mkt-utility-copy">
                <span className="ain-mkt-utility-brand">aiWh</span>
                AI is becoming a utility. We built the meter for AI.
              </p>
            </div>
            <p className="ain-mkt-utility-aside">
              <Link to={AIWH_PATH}>aiWh</Link> — a unit of intelligence.
            </p>
          </div>
        </section>

        <section
          id="enterprise"
          className={`ain-mkt-band ain-mkt-band--split${audience === 'enterprise' ? ' is-focus' : ''}`}
          aria-label="For enterprise"
        >
          <div className="ain-mkt-band-copy">
            <p className="ain-mkt-band-eyebrow">For enterprise</p>
            <h2 className="ain-mkt-band-title">Your AI network, built around your business.</h2>
            <p className="ain-mkt-band-body">
              Bring AI tools and agents into the workflows your organization already runs — with
              managed operations and metered capacity you can plan around.
            </p>
            <ul className="ain-mkt-tags">
              <li>Your workflows</li>
              <li>Managed operations</li>
              <li>Metered AI use</li>
            </ul>
            <Link className="ain-mkt-band-cta" to={PHONE_PATH}>
              Explore the AIWEB app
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
          className={`ain-mkt-band ain-mkt-band--split ain-mkt-band--flip${audience === 'cities' ? ' is-focus' : ''}`}
          aria-label="For cities"
        >
          <div className="ain-mkt-band-copy">
            <p className="ain-mkt-band-eyebrow">For cities</p>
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
                <span className="ain-mkt-product-icon" aria-hidden>
                  <Smartphone size={22} strokeWidth={2} />
                </span>
                <h3 className="ain-mkt-product-name">AIWEB App</h3>
                <p className="ain-mkt-product-detail">
                  Your everyday place to ask, create, and work with AI.
                </p>
                <Link className="ain-mkt-product-link" to={PHONE_PATH}>
                  Explore
                  <ArrowRight size={15} strokeWidth={2.25} aria-hidden />
                </Link>
              </li>
              <li className="ain-mkt-product-card">
                <span className="ain-mkt-product-icon" aria-hidden>
                  <Globe2 size={22} strokeWidth={2} />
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

        <section className="ain-mkt-close" aria-label="Get started">
          <h2 className="ain-mkt-close-title">Let’s bring your AI network online.</h2>
          <p className="ain-mkt-close-body">
            Explore managed AI infrastructure for your organization and the people it serves.
          </p>
          <a className="ain-mkt-close-primary" href="#scale">
            Explore network types
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
          </a>
        </section>
      </main>
    </div>
  );
}
