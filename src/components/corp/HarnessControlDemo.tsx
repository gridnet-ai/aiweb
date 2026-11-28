import { useEffect, useState } from 'react';
import { HarnessMark } from '@/components/corp/HarnessMark';

const DOMAIN_OPTIONS = [
  {
    id: 'general',
    label: 'General',
    detail: 'Open web + live ground truth',
  },
  {
    id: 'legal',
    label: 'Legal',
    detail: 'Case records, citations, reviewed treatment',
  },
  {
    id: 'medical',
    label: 'Medical',
    detail: 'Clinical sources only when verified (pilot)',
  },
  {
    id: 'jobs',
    label: 'Jobs',
    detail: 'Search roles, career counsel, resume and apply prep',
  },
] as const;

const LOCATION_OPTIONS = [
  { id: 'near-me', label: 'Near me' },
  { id: 'san-antonio-tx', label: 'San Antonio, TX' },
  { id: 'austin-tx', label: 'Austin, TX' },
  { id: 'new-york-ny', label: 'New York, NY' },
] as const;

type DomainId = (typeof DOMAIN_OPTIONS)[number]['id'];
type LocationId = (typeof LOCATION_OPTIONS)[number]['id'];
type Selection =
  | { kind: 'domain'; id: DomainId }
  | { kind: 'location'; id: LocationId };

const CYCLE: Selection[] = [
  { kind: 'domain', id: 'general' },
  { kind: 'domain', id: 'legal' },
  { kind: 'domain', id: 'medical' },
  { kind: 'domain', id: 'jobs' },
  { kind: 'location', id: 'near-me' },
  { kind: 'location', id: 'san-antonio-tx' },
];

function selectionLabel(selection: Selection): string {
  if (selection.kind === 'location') {
    return LOCATION_OPTIONS.find((opt) => opt.id === selection.id)?.label ?? 'Near me';
  }
  return DOMAIN_OPTIONS.find((opt) => opt.id === selection.id)?.label ?? 'General';
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="harness-demo-check" fill="none" aria-hidden>
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`harness-demo-chevron${open ? ' harness-demo-chevron--open' : ''}`}
      fill="none"
      aria-hidden
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type HarnessControlDemoProps = {
  className?: string;
};

export function HarnessControlDemo({ className }: HarnessControlDemoProps) {
  const [open, setOpen] = useState(false);
  const [selection, setSelection] = useState<Selection>(CYCLE[0]);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setOpen(true);
      setSelection(CYCLE[0]);
      return;
    }

    let cancelled = false;
    let timer = 0;
    let step = 0;

    const schedule = (delay: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(run, delay);
    };

    const run = () => {
      if (cancelled) return;
      // 0 closed, 1..n open through CYCLE, n+1 close, then loop
      const phase = step % (CYCLE.length + 2);

      if (phase === 0) {
        setOpen(false);
        setSelection(CYCLE[0]);
        schedule(1100);
      } else if (phase === CYCLE.length + 1) {
        setOpen(false);
        schedule(1400);
      } else {
        setOpen(true);
        setSelection(CYCLE[phase - 1]);
        schedule(phase === 1 ? 900 : 1150);
      }
      step += 1;
    };

    schedule(600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reduceMotion]);

  const label = selectionLabel(selection);

  return (
    <div
      className={['harness-demo', open ? 'harness-demo--open' : '', className]
        .filter(Boolean)
        .join(' ')}
      aria-label={`Harness control demo — ${label} selected`}
    >
      <div className="harness-demo-bar">
        <HarnessMark className="harness-demo-h" size={22} />
        <div className="harness-demo-trigger" aria-hidden>
          <span className="harness-demo-label">{label}</span>
          <ChevronIcon open={open} />
        </div>
      </div>

      <div
        className={`harness-demo-menu${open ? ' harness-demo-menu--open' : ''}`}
        role="listbox"
        aria-hidden={!open}
      >
        <div className="harness-demo-menu-inner">
          {DOMAIN_OPTIONS.map((opt) => {
            const selected = selection.kind === 'domain' && selection.id === opt.id;
            return (
              <div
                key={opt.id}
                role="option"
                aria-selected={selected}
                className={`harness-demo-option${selected ? ' harness-demo-option--selected' : ''}`}
              >
                <span className="harness-demo-option-copy">
                  <span className="harness-demo-option-label">{opt.label}</span>
                  <span className="harness-demo-option-detail">{opt.detail}</span>
                </span>
                {selected ? <CheckIcon /> : <span className="harness-demo-check-spacer" aria-hidden />}
              </div>
            );
          })}

          <div className="harness-demo-location-rule" role="presentation">
            <p className="harness-demo-location-heading">Location</p>
          </div>

          {LOCATION_OPTIONS.map((opt) => {
            const selected = selection.kind === 'location' && selection.id === opt.id;
            return (
              <div
                key={opt.id}
                role="option"
                aria-selected={selected}
                className={`harness-demo-option harness-demo-option--location${
                  selected ? ' harness-demo-option--selected' : ''
                }`}
              >
                <span className="harness-demo-option-label">{opt.label}</span>
                {selected ? <CheckIcon /> : <span className="harness-demo-check-spacer" aria-hidden />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
