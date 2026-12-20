import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { NetworkCoverageMap } from '@/components/corp/NetworkCoverageMap';
import { COVERAGE_PATH } from '@/lib/corpSiteRoutes';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

export function CoveragePage() {
  useMarketingPageSeo({
    title: 'Coverage · AI Web Company',
    description:
      'AIWEB network coverage across the United States. San Antonio and San Francisco are live today.',
    canonicalPath: COVERAGE_PATH,
  });

  return (
    <div className="landing-v2">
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
      </main>
    </div>
  );
}
