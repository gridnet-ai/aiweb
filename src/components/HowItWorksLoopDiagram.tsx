export type HowItWorksLoopStep = {
  id: string;
  title: string;
  detail: string;
  signals?: readonly string[];
  icon?: { src: string; alt: string };
};

export type HowItWorksLoopCenter = {
  title: string;
  subtitle: string;
};

export function HowItWorksLoopDiagram({
  center,
  steps,
  markerId = 'prosper-hiw-arrow',
}: {
  center?: HowItWorksLoopCenter;
  steps: readonly HowItWorksLoopStep[];
  markerId?: string;
}) {
  const positions = ['top', 'right', 'bottom', 'left'] as const;

  return (
    <div className="prosper-hiw-loop" aria-label="How AIWEB Browser works">
      <svg className="prosper-hiw-loop-ring" viewBox="0 0 400 400" aria-hidden>
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="currentColor" />
          </marker>
        </defs>
        <circle
          className="prosper-hiw-loop-ring-fill"
          cx="200"
          cy="200"
          r="78"
          fill="currentColor"
        />
        {[
          'M200 52 A148 148 0 0 1 348 200',
          'M348 200 A148 148 0 0 1 200 348',
          'M200 348 A148 148 0 0 1 52 200',
          'M52 200 A148 148 0 0 1 200 52',
        ].map((d) => (
          <path
            key={d}
            className="prosper-hiw-loop-arc"
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            markerEnd={`url(#${markerId})`}
          />
        ))}
      </svg>

      {center ? (
        <div className="prosper-hiw-loop-center">
          <p className="prosper-hiw-loop-center-title">{center.title}</p>
          <p className="prosper-hiw-loop-center-subtitle">{center.subtitle}</p>
        </div>
      ) : null}

      <ol className="prosper-hiw-loop-steps">
        {steps.slice(0, 4).map((step, index) => (
          <li
            key={step.id}
            className={`prosper-hiw-loop-step prosper-hiw-loop-step--${positions[index]}`}
          >
            {step.icon ? (
              <img
                className={[
                  'prosper-hiw-loop-step-icon',
                  /\.svg$/i.test(step.icon.src) ? 'prosper-hiw-loop-step-icon--mark' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                src={step.icon.src}
                alt={step.icon.alt}
              />
            ) : null}
            <div className="prosper-hiw-loop-step-card">
              <span className="prosper-hiw-loop-step-index" aria-hidden>
                {index + 1}
              </span>
              <div className="prosper-hiw-loop-step-copy">
                <p className="prosper-hiw-loop-step-title">{step.title}</p>
                <p className="prosper-hiw-loop-step-detail">{step.detail}</p>
                {step.signals?.length ? (
                  <p className="prosper-hiw-loop-step-signals">
                    <span className="prosper-hiw-loop-step-dots" aria-hidden>
                      <i className="prosper-hiw-dot prosper-hiw-dot--human" />
                      <i className="prosper-hiw-dot prosper-hiw-dot--ai" />
                      <i className="prosper-hiw-dot prosper-hiw-dot--search" />
                      <i className="prosper-hiw-dot prosper-hiw-dot--page" />
                    </span>
                    <span>{step.signals.join(' · ')}</span>
                  </p>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
