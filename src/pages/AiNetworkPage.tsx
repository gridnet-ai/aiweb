import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { AiWifiRouterSection } from '@/components/corp/AiWifiRouterSection';
import { NetworkCoverageMap } from '@/components/corp/NetworkCoverageMap';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import {
  AIWA_PATH,
  AIWEB_NETWORK_PATH,
  AIWIFI_PRODUCT_PATH,
  BROWSER_PATH,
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
    image: {
      src: '/corporate/network/people-community.jpg',
      alt: 'People gathered around a phone in a bright cafe.',
    },
  },
  {
    id: 'man',
    title: 'AI-MAN',
    place: 'District / City',
    scope: 'Metropolitan network scope',
    pool: '1M–50M aiWh (sizing guideline)',
    image: {
      src: '/corporate/network/ai-man-street.png',
      alt: 'Street Wi‑Fi kiosk on a city sidewalk outside a cafe.',
    },
  },
  {
    id: 'wan',
    title: 'AI-WAN',
    place: 'Connected network',
    scope: 'Wide-area network scope',
    pool: 'Above 50M aiWh (sizing guideline)',
    image: {
      src: '/corporate/network/ai-wan-city.jpg',
      alt: 'City skyline at night linked by glowing network arcs.',
    },
  },
] as const;

const NETWORK_AGENTS = [
  {
    id: 'manager',
    name: 'Network Manager',
    detail: 'Intake, priority, and final sign-off.',
    src: '/corporate/network/agents/manager.svg',
  },
  {
    id: 'team-lead',
    name: 'Team Lead',
    detail: 'Changes, dispatch, and close-out.',
    src: '/corporate/network/agents/team-lead.svg',
  },
  {
    id: 'network-administrator',
    name: 'Network Administrator',
    detail: 'Ai-WiFi, VLANs, and the captive portal.',
    src: '/corporate/network/agents/network-administrator.svg',
  },
  {
    id: 'systems-administrator',
    name: 'Systems Administrator',
    detail: 'Servers, patching, and storage.',
    src: '/corporate/network/agents/systems-administrator.svg',
  },
  {
    id: 'sre-observability-engineer',
    name: 'SRE & Observability',
    detail: 'Monitoring, uptime, and recovery.',
    src: '/corporate/network/agents/sre-observability-engineer.svg',
  },
  {
    id: 'database-administrator',
    name: 'Database Administrator',
    detail: 'Data stores, performance, and recovery.',
    src: '/corporate/network/agents/database-administrator.svg',
  },
  {
    id: 'application-engineer',
    name: 'Application Engineer',
    detail: 'APIs, functions, and integrations.',
    src: '/corporate/network/agents/application-engineer.svg',
  },
  {
    id: 'web-engineer',
    name: 'Web Engineer',
    detail: 'Sites, the portal, and hosting deploys.',
    src: '/corporate/network/agents/web-engineer.svg',
  },
  {
    id: 'qa-release-engineer',
    name: 'QA & Release',
    detail: 'Staging checks and release gates.',
    src: '/corporate/network/agents/qa-release-engineer.svg',
  },
  {
    id: 'security-analyst',
    name: 'Security Analyst',
    detail: 'Monitoring, response, and review.',
    src: '/corporate/network/agents/security-analyst.svg',
  },
  {
    id: 'iam-secrets-engineer',
    name: 'IAM & Secrets',
    detail: 'Access, identity, and secret handling.',
    src: '/corporate/network/agents/iam-secrets-engineer.svg',
  },
  {
    id: 'compliance-audit-officer',
    name: 'Compliance & Audit',
    detail: 'Policy, privacy, and audit.',
    src: '/corporate/network/agents/compliance-audit-officer.svg',
  },
  {
    id: 'ai-web-app-developer',
    name: 'AI Web App Developer',
    detail: 'The AIWEB App runtime and experience.',
    src: '/corporate/network/agents/ai-web-app-developer.svg',
  },
  {
    id: 'hardware-field-deployment-engineer',
    name: 'Hardware & Field',
    detail: 'Firmware, provisioning, and rollout.',
    src: '/corporate/network/agents/hardware-field-deployment-engineer.svg',
  },
  {
    id: 'red-team-appsec-engineer',
    name: 'Red Team / AppSec',
    detail: 'Adversarial testing and app security.',
    src: '/corporate/network/agents/red-team-appsec-engineer.svg',
  },
  {
    id: 'ai-safety-model-governance-engineer',
    name: 'AI Safety & Governance',
    detail: 'Model routing and safety controls.',
    src: '/corporate/network/agents/ai-safety-model-governance-engineer.svg',
  },
  {
    id: 'help-desk',
    name: 'Help Desk',
    detail: 'Employee support and escalation.',
    src: '/corporate/network/agents/help-desk.svg',
  },
  {
    id: 'crm',
    name: 'CRM',
    detail: 'Outreach, follow-ups, and opt-outs.',
    src: '/corporate/network/agents/crm.svg',
  },
] as const;

const REMOTE_PROVIDERS = [
  { id: 'chatgpt', label: 'ChatGPT', src: '/corporate/network/providers/chatgpt.png' },
  { id: 'claude', label: 'Claude', src: '/corporate/network/providers/claude.png' },
  { id: 'gemini', label: 'Gemini', src: '/corporate/network/providers/gemini.png' },
  { id: 'grok', label: 'Grok', src: '/corporate/network/providers/grok.png' },
  { id: 'muse', label: 'Muse', src: '/corporate/network/providers/muse.png' },
  { id: 'internet', label: 'Internet', src: '/corporate/network/providers/internet.png' },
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
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname]);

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
        <section
          id="coverage"
          className="lv2p-network"
          aria-label="AIWEB managed AI networks"
        >
          <div className="lv2p-network-copy">
            <h1 className="lv2p-network-headline">
              We deploy{' '}
              <span className="lv2p-network-headline-mark">Super Practical</span> managed AI
              networks for cities and enterprises.
            </h1>
            <p className="lv2p-network-support">
              Built for government and business, and for the people and communities they serve.
            </p>
          </div>
          <NetworkCoverageMap showDesktopDetail={false} />
        </section>

        <AiWifiRouterSection />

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
              src="/corporate/network/people-enterprise-portable.jpg"
              alt="A team collaborating around a laptop beside a portable AIWEB network unit."
            />
          </figure>
        </section>

        <section
          id="remote"
          className="ain-mkt-band ain-mkt-band--split ain-mkt-band--flip"
          aria-label="Remote work and portability"
        >
          <div className="ain-mkt-band-copy">
            <p className="ain-mkt-band-eyebrow">Remote work</p>
            <h2 className="ain-mkt-band-title">Take the network with you.</h2>
            <p className="ain-mkt-band-body">
              Work from home, the office, or the road. A portable AIWEB network keeps the team
              connected to the AI services they already use, and to the internet.
            </p>
            <ul className="ain-mkt-providers" aria-label="AI service providers and internet">
              {REMOTE_PROVIDERS.map((provider) => (
                <li key={provider.id} className="ain-mkt-provider">
                  <img src={provider.src} alt={provider.label} />
                </li>
              ))}
            </ul>
            <ul className="ain-mkt-tags">
              <li>Remote work</li>
              <li>Portable network</li>
              <li>Works anywhere</li>
            </ul>
            <Link className="ain-mkt-band-cta" to={AIWIFI_PRODUCT_PATH}>
              Explore Ai-WiFi
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </Link>
          </div>
          <figure className="ain-mkt-band-media">
            <img
              className="ain-mkt-band-media-img--router"
              src="/corporate/network/portable-network-router.jpg"
              alt="A portable AIWEB network router connected beside a laptop."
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

        <section id="agents" className="ain-mkt-agents" aria-label="IT agents that manage the AI network">
          <div className="ain-mkt-agents-inner">
            <p className="ain-mkt-band-eyebrow">Ai-WiFi</p>
            <h2 className="ain-mkt-agents-title">IT agents that manage your ai-network.</h2>
            <p className="ain-mkt-agents-body">
              A dedicated IT team watches the network, supports the people who use it, and keeps
              Ai-WiFi running.
            </p>
            <ul className="ain-mkt-agents-grid">
              {NETWORK_AGENTS.map((agent) => (
                <li key={agent.id} className="ain-mkt-agent">
                  <img src={agent.src} alt="" width={72} height={72} />
                  <h3 className="ain-mkt-agent-name">{agent.name}</h3>
                  <p className="ain-mkt-agent-detail">{agent.detail}</p>
                </li>
              ))}
            </ul>
          </div>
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
                <li key={item.id} className="ain-mkt-scale-card ain-mkt-scale-card--media">
                  <span className="ain-mkt-scale-icon ain-mkt-scale-icon--media">
                    <img src={item.image.src} alt={item.image.alt} />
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
