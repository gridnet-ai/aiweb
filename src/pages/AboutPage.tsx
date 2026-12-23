import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { AiwebFaqSection } from '@/components/corp/AiwebFaqSection';
import {
  AIWEB_NETWORK_PATH,
  COVERAGE_PATH,
  RESEARCH_PATH,
  TEAM_PATH,
} from '@/lib/corpSiteRoutes';
import { useJsonLd, useMarketingPageSeo, useScrollReveal } from '@/hooks/useScrollReveal';
import { faqPageJsonLd, organizationJsonLd } from '@/lib/siteSeo';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/styles/editorial.css';

const CARDS = [
  {
    to: TEAM_PATH,
    title: 'Leadership',
    image: '/marketing/leadership-card.png',
  },
  {
    to: AIWEB_NETWORK_PATH,
    title: 'How the network works',
    image: '/corporate/network/ai-wan-city.jpg',
  },
  {
    to: RESEARCH_PATH,
    title: 'Research',
    image: '/corporate/network/people-community.jpg',
  },
] as const;

export function AboutPage() {
  const location = useLocation();
  useScrollReveal();
  useMarketingPageSeo({
    title: 'About · AI Web Company',
    description:
      'AIWEB deploys Super Practical managed AI networks for cities and enterprises—street-smart AI for the place you call home, metered in aiWh.',
    canonicalPath: '/about',
  });
  useJsonLd([organizationJsonLd(), faqPageJsonLd()]);

  useEffect(() => {
    if (location.hash === '#faq') {
      document.getElementById('faq')?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [location.hash]);

  return (
    <div className="landing-v2 ed-page">
      <LandingNavV2 />
      <section className="ed-about">
        <div className="ed-wrap">
          <p className="ed-kicker">About AI Web Company</p>
          <h1>Building America's most secure AI-network</h1>
          <p className="ed-about-lede">
            AIWEB deploys and operates managed AI networks for cities and enterprises, for
            government, business, and the communities they serve.
          </p>

          <div className="ed-about-cards" aria-label="Explore AI Web Company">
            {CARDS.map((card) => (
              <Link
                key={card.to}
                className="ed-about-card"
                to={card.to}
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(26,26,26,0.55) 0%, rgba(26,26,26,0.28) 45%, rgba(26,26,26,0.62) 100%), url(${card.image})`,
                }}
              >
                <span className="ed-about-card-title">{card.title}</span>
                <span className="ed-about-card-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>

          <div className="ed-about-split">
            <div>
              <h2>What we do</h2>
              <ul>
                <li>
                  Deploy Super Practical managed AI networks that connect an organization’s
                  information, tools, and services to a street-smart AI assistant.
                </li>
                <li>
                  Operate Phone, Browser, Pages, HITS, Search, and Harness as the product surfaces
                  around that network.
                </li>
                <li>
                  Meter network usage in aiWh, and publish research and company notes with sources
                  and limits.
                </li>
              </ul>
            </div>
          </div>

          <div className="ed-actions">
            <Link className="ed-btn ed-btn-primary" to={COVERAGE_PATH}>
              See the AIWEB network
            </Link>
            <Link className="ed-btn ed-btn-dark" to={TEAM_PATH}>
              Meet leadership
            </Link>
          </div>
        </div>
      </section>
      <div className="lv2p">
        <AiwebFaqSection />
      </div>
    </div>
  );
}
