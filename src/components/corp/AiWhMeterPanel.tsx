import { useEffect, useState } from 'react';

/** Six arc ticks matching AIWEB Browser AiWhMeterIcon geometry, in polar order L→R. */
const SEGMENTS = [
  { d: 'M3.66 15.48A8.4 8.4 0 0 1 4.11 13.63' },
  { d: 'M5.38 11.33A8.4 8.4 0 0 1 6.71 9.97' },
  { d: 'M8.72 8.77A8.4 8.4 0 0 1 10.54 8.23' },
  { d: 'M13.46 8.23A8.4 8.4 0 0 1 15.28 8.77' },
  { d: 'M17.29 9.97A8.4 8.4 0 0 1 18.62 11.33' },
  { d: 'M19.89 13.63A8.4 8.4 0 0 1 20.34 15.48' },
] as const;

export type AiWhMeterPanelProps = {
  /** Target reading to animate toward. */
  value?: number;
  max?: number;
  label?: string;
  className?: string;
  /** Animate needle + count-up on mount. */
  animate?: boolean;
};

export function AiWhMeterPanel({
  value = 26,
  max = 50,
  label = 'AI activity',
  className,
  animate = true,
}: AiWhMeterPanelProps) {
  const [display, setDisplay] = useState(animate ? 0 : value);

  useEffect(() => {
    if (!animate) {
      setDisplay(value);
      return;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, value]);

  const scale = max > 0 ? max : Math.max(1, value * 2, 0.5);
  const ratio = Math.min(1, Math.max(0, display / scale));
  const angle = -90 + ratio * 180;
  const litCount = Math.round(ratio * SEGMENTS.length);

  return (
    <div className={['aiwh-meter-panel', className].filter(Boolean).join(' ')}>
      <svg
        className="aiwh-meter-panel-gauge"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        {SEGMENTS.map((segment, index) => (
          <path
            key={segment.d}
            className={
              index < litCount
                ? 'aiwh-meter-panel-seg aiwh-meter-panel-seg--lit'
                : 'aiwh-meter-panel-seg'
            }
            d={segment.d}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        ))}
        <g
          className="aiwh-meter-panel-needle"
          style={{ transition: 'transform 400ms ease-out' }}
          transform={`rotate(${angle} 12 16.5)`}
        >
          <path d="M12 16.5 V9.6" strokeWidth="2.1" strokeLinecap="round" />
        </g>
        <circle className="aiwh-meter-panel-hub" cx="12" cy="16.5" r="1.55" />
      </svg>
      <p className="aiwh-meter-panel-value">
        <span>{display.toFixed(2)}</span>
        <span className="aiwh-meter-panel-unit"> aiWh</span>
      </p>
      <p className="aiwh-meter-panel-label">{label}</p>
    </div>
  );
}
