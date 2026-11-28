import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AiWhMeterIcon } from '@/components/corp/AiWhMeterIcon';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { AIWH_PATH, BROWSER_PATH } from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

const AIWH_POINTS = [
  {
    id: 'see',
    label: 'See usage',
    detail: 'Get a clear, simple view of AI activity as you work.',
  },
  {
    id: 'compare',
    label: 'Compare work',
    detail: 'See how different tasks use AI, so you can plan your work more easily.',
  },
  {
    id: 'decide',
    label: 'Make better decisions',
    detail: 'Use a shared, easy-to-read signal to guide how and where to use AI.',
  },
] as const;

export function AiWhPage() {
  const { isDark } = useLandingTheme();
  const [meterValue, setMeterValue] = useState(0);

  useMarketingPageSeo({
    title: 'aiWh — the meter for AI',
    description:
      'aiWh makes AI activity visible — the AI watt-hour, a simple meter for AI activity in AIWEB Browser.',
    canonicalPath: AIWH_PATH,
  });

  useEffect(() => {
    const target = 26;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMeterValue(target);
      return;
    }
    let frame = 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setMeterValue(target * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="aiwh-mkt">
        <section className="aiwh-mkt-hero" aria-label="aiWh">
          <div className="aiwh-mkt-hero-copy">
            <div className="aiwh-mkt-brand-row">
              <AiWhMeterIcon
                className="aiwh-mkt-brand-meter"
                value={meterValue}
                max={50}
                size={56}
              />
              <p className="aiwh-mkt-brand">aiWh</p>
            </div>
            <h1 className="aiwh-mkt-headline">
              AI is becoming a utility.
              <br />
              We built the meter for AI.
            </h1>
            <p className="aiwh-mkt-support">
              aiWh makes AI activity visible, helping businesses understand where intelligence is
              being used and make more practical decisions. The AI watt-hour — a simple meter for
              AI activity.
            </p>
            <div className="aiwh-mkt-cta-row">
              <a className="aiwh-mkt-inpage" href="#aiwh-how">
                See how it works
              </a>
            </div>
          </div>

          <figure className="aiwh-mkt-hero-visual">
            <img
              src="/brand/aiwh/aiwh-hero-macbook.png"
              alt="MacBook showing AIWEB Browser with the aiWh meter and This session shortcuts."
            />
          </figure>
        </section>

        <section id="aiwh-about" className="aiwh-mkt-define" aria-label="What aiWh means">
          <div className="aiwh-mkt-define-inner">
            <div className="aiwh-mkt-define-row">
              <AiWhMeterIcon className="aiwh-mkt-define-meter" value={meterValue} max={50} size={28} />
              <span className="aiwh-mkt-define-tagline">aiWh</span>
            </div>
            <p className="aiwh-mkt-definition">
              <span className="aiwh-mkt-definition-term">aiWh</span>
              <span className="aiwh-mkt-definition-pos">noun</span>
              <span className="aiwh-mkt-definition-body">
                One aiWh is one metered unit of intelligence work on the AI Web.
              </span>
            </p>
            <p className="aiwh-mkt-definition-note">
              The key product question is what earns an aiWh — so you can understand what the meter
              is measuring and compare usage fairly.
            </p>
          </div>
        </section>

        <section id="aiwh-how" className="aiwh-mkt-how" aria-label="How aiWh helps">
          <h2 className="aiwh-mkt-section-title">Make AI use easier to understand</h2>
          <ul className="aiwh-mkt-points">
            {AIWH_POINTS.map((point) => (
              <li key={point.id} className={`aiwh-mkt-point aiwh-mkt-point--${point.id}`}>
                <span className="aiwh-mkt-point-dot" aria-hidden />
                <div>
                  <h3 className="aiwh-mkt-point-label">{point.label}</h3>
                  <p className="aiwh-mkt-point-detail">{point.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="aiwh-mkt-lockup" aria-label="aiWh mark">
          <img
            className="aiwh-mkt-lockup-img aiwh-mkt-lockup-img--light"
            src="/brand/aiwh/aiwh-lockup-light.png"
            alt="aiWh meter lockup"
          />
          <img
            className="aiwh-mkt-lockup-img aiwh-mkt-lockup-img--dark"
            src="/brand/aiwh/aiwh-lockup-dark.png"
            alt=""
            aria-hidden
          />
        </section>

        <section className="aiwh-mkt-close" aria-label="Explore AIWEB Browser">
          <h2 className="aiwh-mkt-close-title">Built for super practical customers</h2>
          <p className="aiwh-mkt-close-lede">Make AI useful in everyday business workflows.</p>
          <Link className="aiwh-mkt-close-cta" to={BROWSER_PATH}>
            Explore AIWEB Browser
          </Link>
        </section>
      </main>
    </div>
  );
}
