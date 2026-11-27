import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { LandingParadoxV2 } from '@/components/corp/LandingParadoxV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import {
  useAiwebVcap,
  useJsonLd,
  useMarketingPageSeo,
  useScrollReveal,
} from '@/hooks/useScrollReveal';
import { PHONE_PATH } from '@/lib/corpSiteRoutes';
import {
  DEFAULT_KEYWORDS,
  DEFAULT_PAGE_DESCRIPTION,
  DEFAULT_PAGE_TITLE,
  homePageJsonLd,
  SITE_CANONICAL_DESCRIPTION,
} from '@/lib/siteSeo';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

/** Phone marketing surface — same content as the company homepage, hosted at `/phone`. */
export function PhonePage() {
  const { isDark } = useLandingTheme();
  useScrollReveal();
  useMarketingPageSeo({
    title: DEFAULT_PAGE_TITLE,
    description: DEFAULT_PAGE_DESCRIPTION,
    ogDescription: SITE_CANONICAL_DESCRIPTION,
    twitterDescription: SITE_CANONICAL_DESCRIPTION,
    keywords: DEFAULT_KEYWORDS,
    canonicalPath: PHONE_PATH,
  });
  useJsonLd(homePageJsonLd());
  useAiwebVcap();

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <LandingParadoxV2 />
    </div>
  );
}
