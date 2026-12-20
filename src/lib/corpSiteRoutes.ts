export const HOME_PATH = '/';
export const OS_PATH = '/os';
export const MAIL_PATH = '/mail';
/** Canonical consumer product host (dialer, inbox, Calling Cards, checkout). */
export const PHONE_SITE_URL = 'https://phone.theaiwebcompany.com';
/**
 * @deprecated Mail UI parks to Phone (301). Alias keeps old imports from regressing.
 * Prefer PHONE_SITE_URL for new CTAs.
 */
export const MAIL_SITE_URL = PHONE_SITE_URL;
/** Company-site Phone marketing page (homepage content). */
export const PHONE_PATH = '/phone';
/** Conversations / Calls inbox on Phone. */
export const PHONE_INBOX_URL = `${PHONE_SITE_URL}/inbox`;
/** Company-site HITS marketing page. */
export const HITS_PATH = '/hits';
/** HITS analytics product on Phone. */
export const PHONE_HITS_URL = `${PHONE_SITE_URL}/hits`;
/** Company-site platform onboarding pages (marketing → Phone host). */
export const PHONE_IOS_PATH = '/phone/ios';
export const PHONE_ANDROID_PATH = '/phone/android';
/** @deprecated Use PHONE_IOS_PATH — company site hosts install guides. */
export const PHONE_IOS_INSTALL_URL = PHONE_IOS_PATH;
/** @deprecated Use PHONE_ANDROID_PATH — company site hosts install guides. */
export const PHONE_ANDROID_INSTALL_URL = PHONE_ANDROID_PATH;
/** Phone plan checkout — same query; host is Phone (legacy Mail URLs 301). */
export const PHONE_CHECKOUT_URL = `${PHONE_SITE_URL}/?checkout=phone&from=company&interval=monthly`;
/** Seller checkout on Phone host. */
export const SELLER_CHECKOUT_URL = `${PHONE_SITE_URL}/?checkout=seller&from=company&interval=monthly`;
export const PRICING_PATH = '/pricing';
export const PLUGINS_PATH = '/plugins';
export const PLUGIN_PATH = '/plugin';
/** Marketing page for AIWEB Browser. */
export const BROWSER_PATH = '/browser';
/**
 * Windows installer zip on this site (`public/downloads/`).
 * Preferred `.exe` path needs Firebase Blaze — Spark forbids hosting executables.
 * Until code signing ships, CTAs open the launch waitlist (`BROWSER_DOWNLOAD_LIVE`).
 */
export const BROWSER_DOWNLOAD_URL =
  'https://www.theaiwebcompany.com/downloads/AIWEB-Browser-Setup-win-x64.zip';
/** Marketing page for AIWEB Search (Big Search in the Browser). */
export const SEARCH_PATH = '/search';
/** Marketing page for AIWEB Page. */
export const PAGE_PATH = '/page';
/** Marketing page for aiWh — AI watt-hour meter. */
export const AIWH_PATH = '/aiwh';
/** Marketing page for AIWEB managed AI networks. */
export const AIWEB_NETWORK_PATH = '/aiweb';
/** US coverage map for the AIWEB network. */
export const COVERAGE_PATH = '/coverage';
/** Standalone AI-Wifi captive login/logout portal path (also served at `/` on `aiwifi.theaiwebcompany.com`). */
export const AIWIFI_PATH = '/aiwifi';
/** Marketing product page for the Ai-WiFi router. */
export const AIWIFI_PRODUCT_PATH = '/ai-wifi';
/** True when the current hostname is dedicated to the AI-Wifi portal. */
export function isAiWifiHost(
  hostname: string = typeof window !== 'undefined' ? window.location.hostname : '',
): boolean {
  const host = hostname.toLowerCase();
  return (
    host === 'aiwifi.theaiwebcompany.com' ||
    host === 'www.aiwifi.theaiwebcompany.com' ||
    host === 'wifi.theaiwebcompany.com' ||
    host === 'aiwifi.localhost'
  );
}
/** Marketing page for AI WEB APP — agentic mobile experience. */
export const AIWA_PATH = '/aiwa';
/** AIWEB App sign-in (consumer product). */
export const APP_SIGN_IN_URL = 'https://www.satexasai.com/';
/** Marketing page for Harness — domain control on the browser bar. */
export const HARNESS_PATH = '/harness';
/** Learn more — AIWEB Page product site. */
export const PAGE_LEARN_MORE_URL = 'https://www.theaiwebapp.com';
export const GEEKDOM_PATH = '/geekdom';
export const ALBUM_PATH = '/album';
/** Former marketing home (CorpHero + mission / team / products). */
export const OVERVIEW_PATH = '/overview';
export const ABOUT_PATH = '/about';
export const TEAM_PATH = '/leadership';
export const NEWS_PATH = '/news';
export const RESEARCH_PATH = '/research';
export const VISIBILITY_REPORT_PATH = '/research/sa-texas-ai-visibility-report';
export const PRESS_PATH = '/press';
export const INVESTORS_PATH = '/investors';
export const CAREERS_PATH = '/careers';
export const BLOG_PATH = '/blog';
export const TERMS_PATH = '/terms';
export const PRIVACY_PATH = '/privacy';
export const SUPPORT_PATH = '/support';

export const CORP_NAV_LINKS = [
  { label: 'About', to: ABOUT_PATH },
  { label: 'Leadership', to: TEAM_PATH },
  { label: 'News', to: NEWS_PATH },
  { label: 'Research', to: RESEARCH_PATH },
  { label: 'Press', to: PRESS_PATH },
  { label: 'Investors', to: INVESTORS_PATH },
  { label: 'Careers', to: CAREERS_PATH },
  { label: 'Blog', to: BLOG_PATH },
] as const;

export function newsPostPath(slug: string): string {
  return `${NEWS_PATH}/${slug}`;
}

export function blogPostPath(slug: string): string {
  return `${BLOG_PATH}/${slug}`;
}
