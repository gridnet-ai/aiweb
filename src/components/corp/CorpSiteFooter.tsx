import { Link } from 'react-router-dom';
import { CORP_CONTACTS, SITE_ORIGIN } from '@/lib/aiWebCompanyBrand';
import {
  AIWA_PATH,
  AIWEB_NETWORK_PATH,
  AIWH_PATH,
  APP_SIGN_IN_URL,
  BROWSER_PATH,
  CORP_NAV_LINKS,
  HARNESS_PATH,
  HITS_PATH,
  HOME_PATH,
  PAGE_PATH,
  PHONE_PATH,
  PLUGIN_PATH,
  PRIVACY_PATH,
  SEARCH_PATH,
  SUPPORT_PATH,
  TERMS_PATH,
} from '@/lib/corpSiteRoutes';
import '@/styles/corpSiteFooter.css';

type CorpSiteFooterProps = {
  dark?: boolean;
};

export function CorpSiteFooter({ dark = false }: CorpSiteFooterProps) {
  return (
    <footer className={`corp-site-footer${dark ? ' corp-site-footer--dark' : ''}`}>
      <div className="corp-site-footer-inner">
        <div className="corp-site-footer-top">
          <div className="corp-site-footer-brand">
            <Link to={HOME_PATH} className="corp-site-footer-logo-link" aria-label="AIWEB — home">
              <img
                className="corp-site-footer-logo corp-site-footer-logo--light"
                src="/brand/mail/aiweb-footer-logo-on-light.png"
                alt=""
                width={180}
                height={38}
              />
              <img
                className="corp-site-footer-logo corp-site-footer-logo--dark"
                src="/brand/mail/aiweb-footer-logo-on-dark.png"
                alt=""
                width={180}
                height={38}
              />
            </Link>
            <p className="corp-site-footer-operator">
              This website is operated by Super eComm, Inc., a Delaware corporation.
            </p>
            <address className="corp-site-footer-org">
              <p className="corp-site-footer-org-name">
                Super eComm, Inc.
                <br />
                DBA AIWEB Company
              </p>
              <p>
                110 E Houston Street
                <br />
                3rd Floor
                <br />
                San Antonio, TX 78205
              </p>
              <p>
                Customer Support
                <br />
                <a href={CORP_CONTACTS.support}>support@theaiwebcompany.com</a>
              </p>
              <p>
                <a href={SITE_ORIGIN} rel="noopener noreferrer">
                  theaiwebcompany.com
                </a>
              </p>
            </address>
          </div>

          <div className="corp-site-footer-cols">
            <div className="corp-site-footer-col">
              <h2 className="corp-site-footer-heading">Products</h2>
              <ul className="corp-site-footer-list">
                <li>
                  <Link to={AIWEB_NETWORK_PATH}>Ai-network</Link>
                </li>
                <li>
                  <Link to={PHONE_PATH}>Phone</Link>
                </li>
                <li>
                  <Link to={BROWSER_PATH}>Browser</Link>
                </li>
                <li>
                  <Link to={AIWA_PATH}>AI WEB APP</Link>
                </li>
                <li>
                  <a href={APP_SIGN_IN_URL}>Sign in</a>
                </li>
                <li>
                  <Link to={SEARCH_PATH}>Search</Link>
                </li>
                <li>
                  <Link to={PAGE_PATH}>Page</Link>
                </li>
                <li>
                  <Link to={HITS_PATH}>HITS</Link>
                </li>
                <li>
                  <Link to={AIWH_PATH}>aiWh</Link>
                </li>
                <li>
                  <Link to={HARNESS_PATH}>Harness</Link>
                </li>
                <li>
                  <Link to={PLUGIN_PATH}>Plugin</Link>
                </li>
              </ul>
            </div>

            <div className="corp-site-footer-col">
              <h2 className="corp-site-footer-heading">Company</h2>
              <ul className="corp-site-footer-list">
                {CORP_NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="corp-site-footer-col">
              <h2 className="corp-site-footer-heading">Legal</h2>
              <ul className="corp-site-footer-list">
                <li>
                  <Link to={PRIVACY_PATH}>Privacy Policy</Link>
                </li>
                <li>
                  <Link to={TERMS_PATH}>Terms of Service</Link>
                </li>
                <li>
                  <Link to={SUPPORT_PATH}>Contact</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="corp-site-footer-bottom">
          <p className="corp-site-footer-copy">
            © 2026 Super eComm, Inc. All rights reserved.
          </p>
          <nav className="corp-site-footer-legal" aria-label="Legal">
            <Link to={PRIVACY_PATH}>Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link to={TERMS_PATH}>Terms of Service</Link>
            <span aria-hidden="true">·</span>
            <Link to={SUPPORT_PATH}>Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
