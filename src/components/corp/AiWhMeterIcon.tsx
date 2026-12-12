/**
 * Inline aiWh gauge — same geometry as AIWEB Browser toolbar.
 * Pivot is viewBox (12, 16.5). Angle: −90° empty (left) → +90° full (right).
 */

export type AiWhMeterIconProps = {
  value?: number;
  /** Full-scale aiWh. Defaults to a soft scale that grows with usage. */
  max?: number;
  className?: string;
  size?: number;
};

export function AiWhMeterIcon({
  value = 0,
  max,
  className,
  size = 36,
}: AiWhMeterIconProps) {
  const safeValue = Number.isFinite(value) && value > 0 ? value : 0;
  const scale = max != null && max > 0 ? max : Math.max(1, safeValue * 2, 0.5);
  const ratio = Math.min(1, Math.max(0, safeValue / scale));
  const angle = -90 + ratio * 180;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M3.66 15.48A8.4 8.4 0 0 1 4.11 13.63 M5.38 11.33A8.4 8.4 0 0 1 6.71 9.97 M8.72 8.77A8.4 8.4 0 0 1 10.54 8.23 M13.46 8.23A8.4 8.4 0 0 1 15.28 8.77 M17.29 9.97A8.4 8.4 0 0 1 18.62 11.33 M19.89 13.63A8.4 8.4 0 0 1 20.34 15.48"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g
        style={{
          transformBox: 'view-box',
          transformOrigin: '12px 16.5px',
          transform: `rotate(${angle}deg)`,
          transition: 'transform 70ms linear',
        }}
      >
        <path
          d="M12 16.5 V10.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <circle cx="12" cy="16.5" r="1.45" fill="currentColor" />
    </svg>
  );
}
