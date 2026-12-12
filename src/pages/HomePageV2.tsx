import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { LandingParadoxV2 } from '@/components/corp/LandingParadoxV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import {
  useAiwebVcap,
  useJsonLd,
  useMarketingPageSeo,
  useScrollReveal,
} from '@/hooks/useScrollReveal';
import {
  DEFAULT_KEYWORDS,
  DEFAULT_PAGE_DESCRIPTION,
  DEFAULT_PAGE_TITLE,
  homePageJsonLd,
  SITE_CANONICAL_DESCRIPTION,
  SITE_OG_TITLE,
} from '@/lib/siteSeo';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

/** Live homepage. The pre-Calling-Card version remains at `/archive`. Older homepage remains at `/classic`. */
export function HomePageV2() {
  const { isDark } = useLandingTheme();
  useScrollReveal();
  useMarketingPageSeo({
    title: DEFAULT_PAGE_TITLE,
    description: DEFAULT_PAGE_DESCRIPTION,
    ogTitle: SITE_OG_TITLE,
    ogDescription: SITE_CANONICAL_DESCRIPTION,
    twitterTitle: SITE_OG_TITLE,
    twitterDescription: SITE_CANONICAL_DESCRIPTION,
    keywords: DEFAULT_KEYWORDS,
    canonicalPath: '/',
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
