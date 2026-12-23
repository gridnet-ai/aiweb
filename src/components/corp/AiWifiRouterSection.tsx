import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AIWIFI_PRODUCT_PATH } from '@/lib/corpSiteRoutes';

export function AiWifiRouterSection() {
  return (
    <section id="aiwifi-router" className="ain-router" aria-label="Ai-WiFi router">
      <div className="ain-router-copy">
        <p className="ain-router-kicker">Ai-WiFi</p>
        <h2 className="ain-router-title">Meet Phizzy</h2>
        <p className="ain-router-gen">Generation 1</p>
        <p className="ain-router-sub ain-router-definition">
          <span className="ain-router-definition-term">Physical AI agent</span>
          <span className="ain-router-definition-pos">noun</span>
          <span className="ain-router-definition-body">
            an AI at the Edge solution that sits on your desk and connects you to a metered
            artificial intelligence network.
          </span>
        </p>
        <p className="ain-router-sub">AIWEB Physical AI Agents are Phizzy.</p>
        <Link className="ain-router-link" to={AIWIFI_PRODUCT_PATH}>
          Learn more
          <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
        </Link>
      </div>
      <figure className="ain-router-hero">
        <img
          src="/corporate/network/aiwifi-router-front.png"
          alt="Navy Ai-WiFi router with two antennas, seen from the front."
        />
      </figure>
      <div className="ain-router-detail">
        <figure className="ain-router-detail-media">
          <img
            src="/corporate/network/aiwifi-router-ports.png"
            alt="Rear of the Ai-WiFi router showing USB 3.0, LAN, 2.5G WAN, and power ports."
          />
        </figure>
        <ul className="ain-router-specs">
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
      <p className="ain-router-coming">available 2027</p>
    </section>
  );
}
