import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AIWIFI_PRODUCT_PATH } from '@/lib/corpSiteRoutes';

export function AiWifiRouterSection() {
  return (
    <section id="aiwifi-router" className="ain-router" aria-label="Ai-WiFi router">
      <div className="ain-router-copy">
        <p className="ain-router-kicker">Ai-WiFi</p>
        <h2 className="ain-router-title">Meet the router.</h2>
        <p className="ain-router-sub">
          Compact hardware for the AI network. Set it down, connect, and take it with you.
        </p>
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
