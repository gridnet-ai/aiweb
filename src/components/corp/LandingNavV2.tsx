import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { applyLandingTheme, useLandingTheme } from '@/hooks/useLandingTheme';
import {
  ABOUT_PATH,
  AIWA_PATH,
  AIWEB_NETWORK_PATH,
  AIWH_PATH,
  AIWIFI_PRODUCT_PATH,
  APP_SIGN_IN_URL,
  BROWSER_DOWNLOAD_URL,
  BROWSER_PATH,
  GEEKDOM_PATH,
  HARNESS_PATH,
  HITS_PATH,
  HOME_PATH,
  NEWS_PATH,
  RESEARCH_PATH,
  PAGE_PATH,
  PHONE_ANDROID_PATH,
  PHONE_IOS_PATH,
  PHONE_PATH,
  PHONE_SITE_URL,
  PLUGIN_PATH,
  SEARCH_PATH,
} from '@/lib/corpSiteRoutes';
import { AiWhMeterIcon } from '@/components/corp/AiWhMeterIcon';
import { useBrowserDownloadAction } from '@/components/corp/BrowserLaunchWaitlist';
import { HarnessMark } from '@/components/corp/HarnessMark';
import { BROWSER_DOWNLOAD_LIVE } from '@/lib/browserLaunchWaitlist';
import { PHIZZY_FILMS, phizzyFilmPath } from '@/lib/phizzyFilms';
import {
  detectPhonePlatform,
  phoneDownloadTarget,
} from '@/lib/detectPhonePlatform';
import { trackPhoneInstallEvent } from '@/lib/phoneInstallAnalytics';

const BROWSER_WAITLIST_NAV_PATHS = new Set([
  BROWSER_PATH,
  SEARCH_PATH,
  PAGE_PATH,
  HITS_PATH,
  AIWH_PATH,
  HARNESS_PATH,
]);

export const AGENCY_PILOT_HREF =
  'mailto:support@theaiwebcompany.com?subject=Agency%20pilot%20application';

/** Unsigned visitors land on AIWEB Phone (sign-in / dialer). */
export const OS_LOGIN_HREF = PHONE_SITE_URL;

export const CHATGPT_AIWEB_PLUGIN_HREF =
  'https://chatgpt.com/plugins/plugin_asdk_app_6a8e85029ad08191b8cd1435be85f221?q=call';

const PRODUCT_PATHS = [
  AIWA_PATH,
  BROWSER_PATH,
  PHONE_PATH,
  SEARCH_PATH,
  PAGE_PATH,
  HITS_PATH,
  AIWH_PATH,
  HARNESS_PATH,
  PLUGIN_PATH,
  PHONE_IOS_PATH,
  PHONE_ANDROID_PATH,
] as const;

function NavCloudIcon() {
  return (
    <img className="lv2p-nav-item-icon lv2p-nav-item-icon--cloud" src="/brand/mail/aiweb-cloud.png" alt="" />
  );
}

function NavAppleIcon() {
  return (
    <svg className="lv2p-nav-item-icon" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function NavAndroidIcon() {
  return (
    <svg className="lv2p-nav-item-icon" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M17.59 9.48 19.43 6.3a.6.6 0 0 0-.26-.85.62.62 0 0 0-.83.22l-1.88 3.24a11.4 11.4 0 0 0-8.92 0L5.66 5.67a.62.62 0 0 0-.83-.22.6.6 0 0 0-.26.85l1.84 3.18C4.3 11.04 2.8 14.04 2.8 17.5h18.4c0-3.46-1.5-6.46-3.61-8.02ZM7.5 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm9 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
    </svg>
  );
}

/** Phone dialer HITS mark — rising bars from the app icon set. */
function NavHitsIcon() {
  return (
    <svg
      className="lv2p-nav-item-icon"
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 20v-7M12 20V8M19 20V3" />
    </svg>
  );
}

function ProductLinks({
  onNavigate,
  itemClassName = 'lv2p-nav-item',
}: {
  onNavigate?: () => void;
  itemClassName?: string;
}) {
  return (
    <>
      <Link className={itemClassName} to={AIWA_PATH} onClick={onNavigate}>
        <NavCloudIcon />
        AI WEB APP
      </Link>
      <a className={itemClassName} href={APP_SIGN_IN_URL} onClick={onNavigate}>
        <NavCloudIcon />
        Sign in
      </a>
      <Link className={itemClassName} to={BROWSER_PATH} onClick={onNavigate}>
        <NavCloudIcon />
        Browser
      </Link>
      <Link className={itemClassName} to={PHONE_PATH} onClick={onNavigate}>
        <NavCloudIcon />
        Phone
      </Link>
      <Link className={itemClassName} to={SEARCH_PATH} onClick={onNavigate}>
        <NavCloudIcon />
        Search
      </Link>
      <Link className={itemClassName} to={PAGE_PATH} onClick={onNavigate}>
        <NavCloudIcon />
        Page
      </Link>
      <Link className={itemClassName} to={HITS_PATH} onClick={onNavigate}>
        <NavHitsIcon />
        HITS
      </Link>
      <Link className={itemClassName} to={AIWH_PATH} onClick={onNavigate}>
        <AiWhMeterIcon className="lv2p-nav-item-icon" value={0.4} max={1} size={18} />
        aiWh
      </Link>
      <Link className={itemClassName} to={HARNESS_PATH} onClick={onNavigate}>
        <HarnessMark className="lv2p-nav-item-icon" size={17} />
        Harness
      </Link>
      <Link className={itemClassName} to={PLUGIN_PATH} onClick={onNavigate}>
        <NavCloudIcon />
        Plugin
      </Link>
      <Link className={itemClassName} to={PHONE_IOS_PATH} onClick={onNavigate}>
        <NavAppleIcon />
        iOS
      </Link>
      <Link className={itemClassName} to={PHONE_ANDROID_PATH} onClick={onNavigate}>
        <NavAndroidIcon />
        Android
      </Link>
    </>
  );
}

function PhizzyAgentLinks({
  onNavigate,
  itemClassName = 'lv2p-nav-item',
}: {
  onNavigate?: () => void;
  itemClassName?: string;
}) {
  return (
    <>
      {PHIZZY_FILMS.map((film) => (
        <Link key={film.slug} className={itemClassName} to={phizzyFilmPath(film.slug)} onClick={onNavigate}>
          {film.navLabel}
        </Link>
      ))}
    </>
  );
}

function PrimaryLinks({
  onNavigate,
  itemClassName = 'lv2p-nav-item',
  products,
}: {
  onNavigate?: () => void;
  itemClassName?: string;
  products?: ReactNode;
}) {
  return (
    <>
      <Link className={itemClassName} to={AIWEB_NETWORK_PATH} onClick={onNavigate}>
        <NavCloudIcon />
        Ai-network
      </Link>
      {products}
      <Link className={itemClassName} to={AIWIFI_PRODUCT_PATH} onClick={onNavigate}>
        Ai-WiFi
      </Link>
      <Link className={itemClassName} to={ABOUT_PATH} onClick={onNavigate}>
        About Us
      </Link>
      <Link className={itemClassName} to={NEWS_PATH} onClick={onNavigate}>
        News
      </Link>
      <Link className={itemClassName} to={RESEARCH_PATH} onClick={onNavigate}>
        Research
      </Link>
    </>
  );
}

export function LandingNavV2() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [agentsOpen, setAgentsOpen] = useState(false);
  const location = useLocation();
  const drawerId = useId();
  const productsMenuId = useId();
  const agentsMenuId = useId();
  const productsRef = useRef<HTMLDivElement>(null);
  const agentsRef = useRef<HTMLDivElement>(null);
  const { isLight, toggle } = useLandingTheme();
  const openBrowserWaitlist = useBrowserDownloadAction('nav-download');
  const [downloadHref, setDownloadHref] = useState(
    () => phoneDownloadTarget('other').href,
  );
  const themeable =
    location.pathname === HOME_PATH ||
    location.pathname === PLUGIN_PATH ||
    location.pathname === BROWSER_PATH ||
    location.pathname === SEARCH_PATH ||
    location.pathname === PAGE_PATH ||
    location.pathname === HITS_PATH ||
    location.pathname === AIWH_PATH ||
    location.pathname === AIWEB_NETWORK_PATH ||
    location.pathname === HARNESS_PATH ||
    location.pathname === GEEKDOM_PATH;
  const onProductPage = PRODUCT_PATHS.some(
    (path) => location.pathname === path || location.pathname.startsWith(`${path}/`),
  );

  useEffect(() => {
    if (!themeable) return;
    applyLandingTheme(isLight ? 'light' : 'dark');
  }, [isLight, themeable]);

  const onBrowserFamilyPage = BROWSER_WAITLIST_NAV_PATHS.has(location.pathname);
  /** Until Browser signing ships, every Download CTA opens the launch waitlist. */
  const useBrowserWaitlist = !BROWSER_DOWNLOAD_LIVE;

  useEffect(() => {
    if (useBrowserWaitlist) {
      setDownloadHref('#browser-launch-waitlist');
      return;
    }
    if (onBrowserFamilyPage) {
      setDownloadHref(BROWSER_DOWNLOAD_URL);
      return;
    }
    setDownloadHref(phoneDownloadTarget(detectPhonePlatform()).href);
  }, [onBrowserFamilyPage, useBrowserWaitlist]);

  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
    setAgentsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open && !productsOpen && !agentsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setProductsOpen(false);
        setAgentsOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, productsOpen, agentsOpen]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!productsOpen && !agentsOpen) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (productsOpen && !productsRef.current?.contains(target)) {
        setProductsOpen(false);
      }
      if (agentsOpen && !agentsRef.current?.contains(target)) {
        setAgentsOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [productsOpen, agentsOpen]);

  const closeDrawer = () => setOpen(false);
  const closeProducts = () => setProductsOpen(false);
  const closeAgents = () => setAgentsOpen(false);

  const menu = createPortal(
    <div className={`lv2p-nav-overlay${open ? ' is-open' : ''}${isLight ? ' lv2p-nav-overlay--light' : ''}`}>
      <button
        type="button"
        className="lv2p-nav-backdrop"
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        onClick={closeDrawer}
      />
      <nav
        id={drawerId}
        className={`lv2p-nav-drawer${isLight ? ' lv2p-nav-drawer--light' : ''}`}
        aria-label="Menu"
        aria-hidden={!open}
      >
        <p className="lv2p-nav-drawer-label">Physical Ai Agents</p>
        <div className="lv2p-nav-drawer-sub">
          <PhizzyAgentLinks onNavigate={closeDrawer} />
        </div>
        <PrimaryLinks onNavigate={closeDrawer} />
        <p className="lv2p-nav-drawer-label">Products</p>
        <ProductLinks onNavigate={closeDrawer} />

        {themeable ? (
          <div className="lv2p-nav-theme">
            <div className="lv2p-nav-theme-copy">
              <span className="lv2p-nav-theme-label">Light mode</span>
              <span className="lv2p-nav-theme-hint">{isLight ? 'On' : 'Off'}</span>
            </div>
            <button
              type="button"
              className={`lv2p-nav-theme-toggle${isLight ? ' is-on' : ''}`}
              role="switch"
              aria-checked={isLight}
              aria-label="Light mode"
              tabIndex={open ? 0 : -1}
              onClick={toggle}
            >
              <span className="lv2p-nav-theme-knob" aria-hidden />
            </button>
          </div>
        ) : null}
      </nav>
    </div>,
    document.body,
  );

  return (
    <header className="lv2p-nav">
      <Link to="/" className="lv2p-nav-brand" aria-label="AIWEB — home">
        <img
          className="lv2p-nav-logo lv2p-nav-logo--on-light"
          src="/brand/mail/aiweb-nav-logo-black.png"
          alt=""
        />
        <img
          className="lv2p-nav-logo lv2p-nav-logo--on-dark"
          src="/brand/mail/aiweb-nav-logo-white.png"
          alt=""
        />
      </Link>
      <nav className="lv2p-nav-links" aria-label="Landing">
        <div className={`lv2p-nav-products${agentsOpen ? ' is-open' : ''}`} ref={agentsRef}>
          <button
            type="button"
            className="lv2p-nav-item lv2p-nav-products-toggle"
            aria-expanded={agentsOpen}
            aria-controls={agentsMenuId}
            aria-haspopup="true"
            onClick={() => {
              setAgentsOpen((value) => !value);
              setProductsOpen(false);
            }}
          >
            Physical Ai Agents
            <svg className="lv2p-nav-products-chevron" viewBox="0 0 12 12" aria-hidden>
              <path
                d="M2.2 4.2 6 8l3.8-3.8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div id={agentsMenuId} className="lv2p-nav-products-menu lv2p-nav-agents-menu" hidden={!agentsOpen}>
            <PhizzyAgentLinks
              onNavigate={closeAgents}
              itemClassName="lv2p-nav-item lv2p-nav-products-item"
            />
          </div>
        </div>
        <PrimaryLinks
          products={
            <div className={`lv2p-nav-products${productsOpen ? ' is-open' : ''}`} ref={productsRef}>
              <button
                type="button"
                className={`lv2p-nav-item lv2p-nav-products-toggle${onProductPage ? ' is-current' : ''}`}
                aria-expanded={productsOpen}
                aria-controls={productsMenuId}
                aria-haspopup="true"
                onClick={() => {
                  setProductsOpen((value) => !value);
                  setAgentsOpen(false);
                }}
              >
                Products
                <svg className="lv2p-nav-products-chevron" viewBox="0 0 12 12" aria-hidden>
                  <path
                    d="M2.2 4.2 6 8l3.8-3.8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div
                id={productsMenuId}
                className="lv2p-nav-products-menu"
                hidden={!productsOpen}
              >
                <ProductLinks
                  onNavigate={closeProducts}
                  itemClassName="lv2p-nav-item lv2p-nav-products-item"
                />
              </div>
            </div>
          }
        />
      </nav>
      <div className="lv2p-nav-actions">
        <a
          className="lv2p-nav-try"
          href={downloadHref}
          aria-label={
            useBrowserWaitlist
              ? 'Get notified about AIWEB Browser'
              : onBrowserFamilyPage
                ? 'Download AIWEB Browser'
                : 'Download the app'
          }
          aria-haspopup={useBrowserWaitlist ? 'dialog' : undefined}
          download={
            !useBrowserWaitlist && onBrowserFamilyPage
              ? 'AIWEB-Browser-Setup-win-x64.zip'
              : undefined
          }
          onClick={(event: MouseEvent<HTMLAnchorElement>) => {
            if (useBrowserWaitlist) {
              openBrowserWaitlist(event);
              return;
            }
            if (onBrowserFamilyPage) return;
            const target = phoneDownloadTarget(detectPhonePlatform());
            trackPhoneInstallEvent({
              event: 'phone_install_download_click',
              platform: target.platform,
            });
            // Same-tab to OS download page; that page starts the Phone host install.
            event.preventDefault();
            window.location.assign(target.href);
          }}
        >
          Download
        </a>
        <button
          type="button"
          className="lv2p-nav-menu"
          aria-expanded={open}
          aria-controls={drawerId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="lv2p-nav-menu-label">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={`lv2p-nav-menu-icon${open ? ' is-open' : ''}`} aria-hidden>
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
      {menu}
    </header>
  );
}
