import { Link } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { AIWIFI_PATH, AIWIFI_PRODUCT_PATH } from '@/lib/corpSiteRoutes';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/styles/aiwifiProduct.css';

const PROVIDERS = [
  { id: 'chatgpt', label: 'ChatGPT', src: '/corporate/network/providers/chatgpt.png' },
  { id: 'claude', label: 'Claude', src: '/corporate/network/providers/claude.png' },
  { id: 'gemini', label: 'Gemini', src: '/corporate/network/providers/gemini.png' },
  { id: 'grok', label: 'Grok', src: '/corporate/network/providers/grok.png' },
  { id: 'muse', label: 'Muse', src: '/corporate/network/providers/muse.png' },
  { id: 'internet', label: 'Internet', src: '/corporate/network/providers/internet.png' },
] as const;

export function AiWifiProductPage() {
  useMarketingPageSeo({
    title: 'Ai-WiFi · AI Web Company',
    description:
      'Ai-WiFi is the compact router for the AI network. Connect people to AI service providers and the internet, at a desk or on the road.',
    canonicalPath: AIWIFI_PRODUCT_PATH,
  });

  return (
    <div className="landing-v2 aiw-page">
      <LandingNavV2 />
      <nav className="aiw-local" aria-label="Ai-WiFi">
        <div className="aiw-local-inner">
          <a className="aiw-local-name" href="#overview">
            Ai-WiFi
          </a>
          <div className="aiw-local-links">
            <a href="#overview">Overview</a>
            <a href="#providers">Providers</a>
            <a href="#specs">Specs</a>
            <Link className="aiw-local-connect" to={AIWIFI_PATH}>
              Connect
            </Link>
          </div>
        </div>
      </nav>

      <main>
        <section id="overview" className="aiw-hero" aria-label="Ai-WiFi overview">
          <p className="aiw-kicker">Ai-WiFi</p>
          <h1>The network, ready when you are.</h1>
          <p className="aiw-lead">
            A compact router for the AI network. Set it down, connect, and take it with you.
          </p>
          <figure className="aiw-hero-media">
            <img
              src="/corporate/network/aiwifi-router-front.png"
              alt="Navy Ai-WiFi router with two antennas, seen from the front."
            />
          </figure>
        </section>

        <section className="aiw-feature" aria-label="Ai-WiFi beside a laptop">
          <div className="aiw-feature-copy">
            <h2>Set it beside the work.</h2>
            <p>
              Plug in, place it next to the laptop, and bring the network to the desk, the table,
              or the road.
            </p>
          </div>
          <figure className="aiw-feature-media">
            <img
              src="/corporate/network/portable-network-router.jpg"
              alt="Ai-WiFi router connected beside a laptop."
            />
          </figure>
        </section>

        <section className="aiw-feature aiw-feature--flip" aria-label="Ai-WiFi with a team">
          <div className="aiw-feature-copy">
            <h2>Built for the room.</h2>
            <p>
              One portable unit on the table keeps a team connected while they work together.
            </p>
          </div>
          <figure className="aiw-feature-media">
            <img
              src="/corporate/network/people-enterprise-portable.jpg"
              alt="A team collaborating around a laptop beside a portable Ai-WiFi router."
            />
          </figure>
        </section>

        <section id="providers" className="aiw-providers" aria-label="AI service providers">
          <p className="aiw-kicker">AI service providers</p>
          <h2>The AI people already use.</h2>
          <p className="aiw-lead">
            Ai-WiFi connects people to AI service providers and to the internet. ChatGPT, Claude,
            Gemini, Grok, and Muse are frontier companies. More independent AI service providers
            are part of that picture too.
          </p>
          <ul className="aiw-provider-row" aria-label="AI service provider and internet icons">
            {PROVIDERS.map((provider) => (
              <li key={provider.id}>
                <img src={provider.src} alt={provider.label} />
              </li>
            ))}
          </ul>
        </section>

        <section id="specs" className="aiw-specs" aria-label="Ai-WiFi specs">
          <div className="aiw-specs-copy">
            <p className="aiw-kicker">Specs</p>
            <h2>Ports, clearly labeled.</h2>
            <ul>
              <li>
                <span>USB 3.0</span>
                <strong>Connect</strong>
              </li>
              <li>
                <span>LAN</span>
                <strong>Local network</strong>
              </li>
              <li>
                <span>2.5G WAN</span>
                <strong>Uplink</strong>
              </li>
              <li>
                <span>Power</span>
                <strong>USB-C</strong>
              </li>
            </ul>
          </div>
          <figure className="aiw-specs-media">
            <img
              src="/corporate/network/aiwifi-router-ports.png"
              alt="Rear of the Ai-WiFi router showing USB 3.0, LAN, 2.5G WAN, and power ports."
            />
          </figure>
        </section>

        <section className="aiw-close" aria-label="Connect to Ai-WiFi">
          <h2>Connect to Ai-WiFi.</h2>
          <p>Sign in on the network and get online.</p>
          <Link className="aiw-close-link" to={AIWIFI_PATH}>
            Connect
          </Link>
        </section>
      </main>
    </div>
  );
}
