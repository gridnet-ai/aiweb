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
  homePageJsonLd,
  SITE_CANONICAL_DESCRIPTION,
} from '@/lib/siteSeo';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

/** Phone marketing surface at `/phone`. */
export function PhonePage() {
  const { isDark } = useLandingTheme();
  useScrollReveal();
  useMarketingPageSeo({
    title: 'AIWEB Phone — your number on the AIWEB',
    description:
      'Get your AI Number, take Calls from AI assistants, and install AIWEB Phone on iOS or Android.',
    ogDescription: SITE_CANONICAL_DESCRIPTION,
    twitterDescription: SITE_CANONICAL_DESCRIPTION,
    keywords: DEFAULT_KEYWORDS,
    canonicalPath: PHONE_PATH,
  });
  useJsonLd(homePageJsonLd({ faq: true }));
  useAiwebVcap();

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <LandingParadoxV2 page="phone" />
    </div>
  );
}
