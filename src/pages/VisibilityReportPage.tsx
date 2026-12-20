import { Link } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { RESEARCH_PATH, SUPPORT_PATH } from '@/lib/corpSiteRoutes';
import { useMarketingPageSeo, useScrollReveal } from '@/hooks/useScrollReveal';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/styles/editorial.css';

const SIGNALS = [
  ['JSON-LD structured data', '2', '1.6%'],
  ['llms.txt file', '4', '3.2%'],
  ['MCP endpoint', '4', '3.2%'],
  ['OpenAPI specification', '4', '3.2%'],
] as const;

export function VisibilityReportPage() {
  useScrollReveal();
  useMarketingPageSeo({
    title: 'SA Texas AI Visibility Report · AI Web Company',
    description:
      'A source-linked briefing on AI visibility among 273 Black-owned businesses registered in San Antonio City Council District One.',
    canonicalPath: '/research/sa-texas-ai-visibility-report',
  });

  return (
    <div className="landing-v2 ed-page">
      <LandingNavV2 />
      <article>
        <header className="ed-report-hero">
          <div className="ed-wrap ed-report-hero-grid">
            <div>
              <div className="ed-report-eyebrow">
                <span>AI Web Company</span>
                <span>·</span>
                <span>Research brief 01</span>
              </div>
              <h1>
                SA Texas AI
                <br />
                <em>Visibility Report</em>
              </h1>
              <p className="ed-report-deck">
                What a May 2026 study of 273 Black-owned businesses registered in San Antonio’s
                District One found about business visibility across AI assistants—and what the
                community should measure next.
              </p>
              <div className="ed-report-meta">
                <span>Data collection · May 2026</span>
                <span>Report brief · December 2026</span>
              </div>
              <div className="ed-actions">
                <button type="button" className="ed-btn ed-btn-primary" onClick={() => window.print()}>
                  Export / save as PDF ↓
                </button>
                <Link className="ed-btn ed-btn-ghost" to={RESEARCH_PATH}>
                  Browse research →
                </Link>
              </div>
            </div>
            <div className="ed-number-card">
              <div className="ed-number-label">District One business sample</div>
              <strong>273</strong>
              <span>Black-owned businesses analyzed</span>
              <div className="ed-number-divider" />
              <div className="ed-number-callout">
                <b>29</b>
                <span>
                  had measurable AI search visibility
                  <br />
                  <em>10.6% of the study sample</em>
                </span>
              </div>
            </div>
          </div>
        </header>

        <section className="ed-report-section">
          <div className="ed-wrap ed-report-intro-grid">
            <div>
              <p className="ed-kicker">The question</p>
              <h2>Can AI find and describe local businesses accurately?</h2>
            </div>
            <div>
              <p>
                This briefing looks at one local sample: 273 Black-owned businesses registered in
                District One. The original analysis checked for websites and selected AI-readiness
                signals, then tested business domains across five AI assistants.
              </p>
              <p>
                The results point to two different issues: many businesses had no website in the
                registry, and many that did had no measurable AI visibility in the study. Those
                findings deserve attention—but they do not tell us what every resident experiences
                or prove why a business did or did not appear.
              </p>
            </div>
          </div>
        </section>

        <section className="ed-report-section">
          <div className="ed-wrap">
            <p className="ed-kicker">The sample at a glance</p>
            <h2>A local baseline—not a citywide estimate.</h2>
            <p className="ed-intro">
              These figures describe the businesses in the study dataset. They should not be
              generalized to every Black-owned business in San Antonio.
            </p>
            <div className="ed-kpi-grid">
              <article className="ed-kpi-card">
                <span>In the study</span>
                <b>273</b>
                <p>Businesses registered in District One</p>
              </article>
              <article className="ed-kpi-card ed-kpi-card--teal">
                <span>Had a domain</span>
                <b>126</b>
                <p>46.2% of the 273 businesses</p>
              </article>
              <article className="ed-kpi-card ed-kpi-card--gold">
                <span>Measurable AI visibility</span>
                <b>29</b>
                <p>10.6% of the 273 businesses</p>
              </article>
              <article className="ed-kpi-card ed-kpi-card--navy">
                <span>Websites with zero visibility score</span>
                <b>73</b>
                <p>57.9% of the 126 businesses with a domain</p>
              </article>
            </div>
          </div>
        </section>

        <section className="ed-report-section">
          <div className="ed-wrap">
            <p className="ed-kicker">What the counts show</p>
            <h2>Web presence and AI visibility are related questions—but different measures.</h2>
            <div className="ed-chart-grid">
              <article className="ed-chart-card">
                <div className="ed-chart-title-row">
                  <div>
                    <span className="ed-chart-kicker">01 · Web presence</span>
                    <h3>About 1 in 2 had a website.</h3>
                  </div>
                  <span className="ed-chart-total">273 total</span>
                </div>
                <div className="ed-bar-item">
                  <div className="ed-bar-label">
                    <b>Had a domain</b>
                    <span>126 · 46.2%</span>
                  </div>
                  <div className="ed-bar-track">
                    <i style={{ width: '46.2%' }} />
                  </div>
                </div>
                <div className="ed-bar-item">
                  <div className="ed-bar-label">
                    <b>No domain listed</b>
                    <span>147 · 53.8%</span>
                  </div>
                  <div className="ed-bar-track">
                    <i className="is-alt" style={{ width: '53.8%' }} />
                  </div>
                </div>
                <p className="ed-chart-note">
                  “No domain listed” means no website domain was recorded for that business in the
                  source registry; it does not establish whether the business has any online
                  presence.
                </p>
              </article>

              <article className="ed-chart-card">
                <div className="ed-chart-title-row">
                  <div>
                    <span className="ed-chart-kicker">02 · AI visibility</span>
                    <h3>Measurable visibility was uncommon.</h3>
                  </div>
                  <span className="ed-chart-total">273 total</span>
                </div>
                <div>
                  <div className="ed-visibility-meter-top">
                    <b>29 of 273</b>
                    <span>10.6%</span>
                  </div>
                  <div className="ed-visibility-track">
                    <i style={{ width: '10.6%' }} />
                  </div>
                  <div className="ed-visibility-legend">
                    <span>
                      <i className="is-navy" /> Measurable AI visibility · 29
                    </span>
                    <span>
                      <i className="is-grey" /> No measurable visibility · 244
                    </span>
                  </div>
                </div>
                <p className="ed-chart-note">
                  “No measurable visibility” is not the same as an inaccurate answer. The study did
                  not report a combined count for businesses that were both visible and incorrectly
                  described.
                </p>
              </article>

              <article className="ed-chart-card ed-chart-card--wide">
                <div className="ed-chart-title-row">
                  <div>
                    <span className="ed-chart-kicker">03 · Technical signals reviewed</span>
                    <h3>Few domains showed the selected signals.</h3>
                  </div>
                  <span className="ed-chart-total">126 domains</span>
                </div>
                <div className="ed-signals-grid">
                  {SIGNALS.map(([label, count, pct]) => (
                    <div className="ed-signal" key={label}>
                      <span className="ed-signal-label">{label}</span>
                      <b>
                        {count} <small>/ 126</small>
                      </b>
                      <div className="ed-signal-track">
                        <i style={{ width: pct }} />
                      </div>
                      <span className="ed-signal-pct">{pct}</span>
                    </div>
                  ))}
                </div>
                <p className="ed-chart-note">
                  Counts are from the original report. These technical signals are not proven
                  prerequisites for AI visibility; the study does not establish that adding one will
                  cause a business to appear.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="ed-report-section">
          <div className="ed-wrap ed-findings-grid">
            <div>
              <p className="ed-kicker">What stood out</p>
              <h2>Five models. One local business question.</h2>
              <p className="ed-intro">
                The original paper describes cases where AI answers disagreed or matched a similarly
                named organization elsewhere.
              </p>
              <div className="ed-case-study">
                <div className="ed-case-label">Illustrative case · General contractor</div>
                <h3>4 of 5 model responses were missing or pointed elsewhere.</h3>
                <p>
                  In an example summarized by the original report, ChatGPT suggested unrelated firms,
                  Claude returned no data, Gemini and Grok described out-of-state businesses, and
                  Perplexity identified the San Antonio business.
                </p>
                <div className="ed-case-score">
                  <span>4 responses missing / mismatched</span>
                  <span>1 identified locally</span>
                </div>
              </div>
            </div>
            <div className="ed-finding-list">
              <article>
                <span>01</span>
                <div>
                  <b>A website did not guarantee AI visibility.</b>
                  <p>73 of 126 businesses with a domain had a zero AI visibility score in the study.</p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <b>Visibility and accuracy are separate.</b>
                  <p>
                    A business can appear in an answer and still be described incorrectly. The report
                    does not quantify that combined condition across all 273 records.
                  </p>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <b>Local results can be hard to interpret.</b>
                  <p>
                    AI models may return no match, a similar name, or a different business. The
                    five-model examples are snapshots from May 2026.
                  </p>
                </div>
              </article>
              <article>
                <span>04</span>
                <div>
                  <b>This baseline can be repeated.</b>
                  <p>
                    A consistent local method can track whether visibility, accuracy, and next-step
                    usefulness change over time.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="ed-report-section">
          <div className="ed-wrap">
            <p className="ed-kicker">What can be measured next</p>
            <h2>Turn a baseline into a community scorecard.</h2>
            <p className="ed-intro">
              These are proposed measures for future pilot evaluation—not results already collected.
            </p>
            <div className="ed-next-metrics" style={{ marginTop: 22 }}>
              <article>
                <span>01</span>
                <div>
                  <b>Access & repeat use</b>
                  <p>Can residents reach the agent on the devices they already use, and do they return?</p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <b>Useful outcomes</b>
                  <p>Did the resident find an answer, source, service, or next step that helped?</p>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <b>Business accuracy</b>
                  <p>
                    When AI mentions a local business, is its name, location, service, and source
                    correct?
                  </p>
                </div>
              </article>
              <article>
                <span>04</span>
                <div>
                  <b>Community confidence</b>
                  <p>Can people check the source and tell when the agent is uncertain?</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="ed-report-section">
          <div className="ed-wrap ed-method-grid">
            <div>
              <p className="ed-kicker">Method & limits</p>
              <h2>Read the numbers in context.</h2>
            </div>
            <div className="ed-method-copy">
              <p>
                <b>Original study:</b> The May 2026 District One visibility analysis published June
                2026 as <em>Sweet 16</em>. Data cover 273 Black-owned businesses registered in San
                Antonio City Council District One, using the Bexar County BOB registry.
              </p>
              <p>
                <b>Reported approach:</b> domains were queried across ChatGPT, Claude, Gemini, Grok,
                and Perplexity. The study reviewed AI responses for accuracy, citation quality, and
                model disagreement, and checked for JSON-LD, llms.txt, MCP endpoints, and OpenAPI
                specifications.
              </p>
              <p>
                <b>Limits:</b> the public paper does not document exact prompts, model versions,
                query repetition, or a reproducibility protocol. The dataset is a registry
                sample—not a census of all District One or San Antonio Black-owned businesses.
                Results are a May 2026 snapshot.
              </p>
              <p>
                <b>Attribution:</b> This page is a community briefing based on that study. It is not
                a new independent run of the five-model test. The original study’s date, method, and
                sample geography are credited here. The briefing was first published by SA Texas AI.
              </p>
            </div>
          </div>
        </section>

        <section className="ed-report-section">
          <div className="ed-wrap">
            <p className="ed-kicker">Sources</p>
            <h2>Follow the evidence.</h2>
            <ol className="ed-source-list">
              <li>
                <span>01</span>
                <div>
                  <b>District One AI visibility study (May–June 2026).</b> Analysis of 273
                  Black-owned businesses registered in San Antonio City Council District One. This
                  briefing uses the accurate sample geography (District One).
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <b>U.S. Census Bureau.</b> QuickFacts: Bexar County, Texas; 2020–2024 broadband
                  subscription estimate.{' '}
                  <a
                    href="https://www.census.gov/quickfacts/fact/table/bexarcountytexas/COM100223"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open source →
                  </a>
                </div>
              </li>
            </ol>
            <div className="ed-funder-note">
              <b>For community review</b>
              <p>
                AI Web Company invites local organizations to review the findings, share the report,
                and discuss whether a District One AI learning and business-visibility pilot fits
                their work.
              </p>
              <Link className="ed-btn ed-btn-primary" to={SUPPORT_PATH}>
                Contact the company →
              </Link>
              <small>
                Support does not buy influence over AI answers, public-service information, or
                community data.
              </small>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
