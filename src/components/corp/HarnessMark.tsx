/** Bold H mark — same signal as AIWEB Browser Harness control. */

export type HarnessMarkProps = {
  className?: string;
  size?: number;
};

export function HarnessMark({ className, size = 18 }: HarnessMarkProps) {
  return (
    <span
      className={['harness-mark', className].filter(Boolean).join(' ')}
      style={{ fontSize: `${size}px`, width: size, height: size, lineHeight: `${size}px` }}
      aria-hidden
    >
      H
    </span>
  );
}
