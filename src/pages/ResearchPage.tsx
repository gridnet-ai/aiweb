import { Link } from 'react-router-dom';
import { EditorialTabs } from '@/components/corp/EditorialTabs';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { VISIBILITY_REPORT_PATH } from '@/lib/corpSiteRoutes';
import { useMarketingPageSeo, useScrollReveal } from '@/hooks/useScrollReveal';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/styles/editorial.css';

export function ResearchPage() {
  useScrollReveal();
  useMarketingPageSeo({
    title: 'Research · AI Web Company',
    description:
      'Research and local evidence from AI Web Company on AI visibility, access, and how people find useful local information.',
    canonicalPath: '/research',
  });

  return (
    <div className="landing-v2 ed-page">
      <LandingNavV2 />
      <section className="ed-hero">
        <div className="ed-wrap">
          <p className="ed-kicker">Research library</p>
          <h1>
            Local questions deserve <em>clear evidence.</em>
          </h1>
          <p className="ed-lead">
            Reports and briefings on AI visibility, access, and how people find useful local
            information.
          </p>
          <EditorialTabs current="research" />
        </div>
      </section>

      <section className="ed-section">
        <div className="ed-wrap">
          <div className="ed-research-toolbar">
            <div>
              <p className="ed-kicker">Featured report</p>
              <h2>District One AI visibility</h2>
            </div>
            <span className="ed-report-count">01 · Report</span>
          </div>

          <Link className="ed-report-card" to={VISIBILITY_REPORT_PATH}>
            <div className="ed-report-card-art">
              <span className="ed-report-card-overline">SA Texas AI Visibility Report</span>
              <strong>273</strong>
              <span className="ed-report-card-sub">local businesses in the study sample</span>
              <div className="ed-mini-bar" aria-hidden="true">
                <i />
              </div>
              <span className="ed-report-card-metric">10.6% had measurable AI visibility</span>
            </div>
            <div className="ed-report-card-copy">
              <div className="ed-meta">District One · Research conducted May 2026</div>
              <h2>SA Texas AI Visibility Report</h2>
              <p>
                A clear, source-linked briefing on findings from an analysis of 273 Black-owned
                businesses registered in San Antonio City Council District One.
              </p>
              <div className="ed-report-tags">
                <span>AI visibility</span>
                <span>Black-owned businesses</span>
                <span>Community data</span>
              </div>
              <span className="ed-read">Open report →</span>
            </div>
          </Link>

          <div className="ed-note">
            <b>About this library</b>
            <span>
              Reports distinguish original study data from interpretation and proposed future
              measures. Each finding includes its source, timeframe, and limits.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
