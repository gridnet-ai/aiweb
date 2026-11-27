import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { DEFAULT_PAGE_TITLE } from '@/lib/siteSeo';
import {
  PROSPER_DECK_SLIDES,
  PROSPER_PRODUCT_LOOP,
} from '@/pitchdeck/prosperContent';
import {
  ProsperHowItWorksChat,
  ProsperPhoneExampleTitle,
} from '@/pitchdeck/ProsperHowItWorksChat';
import {
  HowItWorksLoopDiagram,
  type HowItWorksLoopCenter,
  type HowItWorksLoopStep,
} from '@/components/HowItWorksLoopDiagram';
import '@/pages/pitchdeck.css';
import '@/pitchdeck/prosper.css';

export type VerticalDeckSlides = typeof PROSPER_DECK_SLIDES;

export type VerticalPitchDeckProps = {
  coverAccent: string;
  brandName: string;
  documentTitle: string;
  /** Health (default red) or Business (Phone blue). */
  accentTone?: 'health' | 'business';
  /** Health or Business deck slides. */
  deckSlides?: readonly Record<string, unknown>[];
};

type Slide = {
  id: string;
  section: string;
  render: () => ReactNode;
};

type ProductLoopData = typeof PROSPER_PRODUCT_LOOP;

function SlideShell({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="pd-stack prosper-slide">
      {kicker ? <p className="prosper-kicker">{kicker}</p> : null}
      <h1 className="prosper-title">{title}</h1>
      {children}
    </div>
  );
}

function AssistantLogoRow({
  assistants,
}: {
  assistants: readonly { id: string; label: string; src: string }[];
}) {
  return (
    <ul
      className="prosper-assistant-row"
      aria-label={assistants.map((assistant) => assistant.label).join(', ')}
    >
      {assistants.map((assistant) => (
        <li key={assistant.id} className={`prosper-assistant prosper-assistant--${assistant.id}`}>
          <img className="prosper-assistant-img" src={assistant.src} alt={assistant.label} />
        </li>
      ))}
    </ul>
  );
}

function ProductLoop({ loop }: { loop: ProductLoopData }) {
  return (
    <div className="prosper-product-loop" aria-label="Send and receive">
      <div className="prosper-product-loop-forward">
        <span className="prosper-product-loop-label">{loop.send.label}</span>
        <span
          className="prosper-product-loop-arrow prosper-product-loop-arrow--extended"
          aria-hidden
        />
        <span className="prosper-product-loop-label">{loop.receive.label}</span>
        <figure className="prosper-product-shot prosper-product-shot--send">
          {'sides' in loop.send && loop.send.sides?.length ? (
            <div className="prosper-product-shot-sides" aria-hidden>
              {loop.send.sides.map((side) => (
                <img
                  key={side.src}
                  className="prosper-product-shot-side"
                  src={side.src}
                  alt=""
                />
              ))}
            </div>
          ) : null}
          <img
            className="prosper-product-shot-fg"
            src={loop.send.src}
            alt={loop.send.alt}
          />
        </figure>
        <span className="prosper-product-loop-gutter" aria-hidden />
        <figure className="prosper-product-shot prosper-product-shot--receive">
          {'backdrop' in loop.receive && loop.receive.backdrop ? (
            <img
              className="prosper-product-shot-backdrop"
              src={loop.receive.backdrop.src}
              alt=""
              aria-hidden
            />
          ) : null}
          <img
            className="prosper-product-shot-fg"
            src={loop.receive.src}
            alt={loop.receive.alt}
          />
        </figure>
        <span className="prosper-product-loop-label">{loop.receive.label}</span>
        <span
          className="prosper-product-loop-arrow prosper-product-loop-arrow--extended prosper-product-loop-arrow--back"
          aria-hidden
        />
        <span className="prosper-product-loop-label">{loop.send.label}</span>
      </div>
    </div>
  );
}

function FounderHighlightIcon({ kind }: { kind: string }) {
  switch (kind) {
    case 'military':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M12 2.5 14.2 8h5.8l-4.7 3.4 1.8 5.6L12 13.8 7 17l1.8-5.6L4 8h5.8L12 2.5z"
          />
        </svg>
      );
    case 'health':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M10.5 4h3v6.5H20v3h-6.5V20h-3v-6.5H4v-3h6.5V4z"
          />
        </svg>
      );
    case 'venture':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M4 18h3V9H4v9zm6.5 0h3V6h-3v12zM17 18h3V3h-3v15zM3 20h18v2H3v-2z"
          />
        </svg>
      );
    case 'build':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M8 11a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm8.5 1a3.5 3.5 0 1 1 3.5-3.5 3.5 3.5 0 0 1-3.5 3.5zM2.5 20.5v-1.2c0-2.8 3.1-4.3 5.5-4.3s5.5 1.5 5.5 4.3v1.2zm10.2 0v-1c0-1.7.8-3 2.1-3.8a6.3 6.3 0 0 1 3.7-1.1c2.1 0 5 1.3 5 4v1.9z"
          />
        </svg>
      );
    case 'art':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M7.5 3.5A3.5 3.5 0 0 0 4 7v.5c0 1.4.8 2.3 1.7 3.2.7.7 1.3 1.3 1.3 2.3v1.5h2V12c0-1.4-.8-2.3-1.7-3.2-.7-.7-1.3-1.3-1.3-2.3V7a1.5 1.5 0 0 1 3 0c0 .4-.1.7-.4 1.1l1.5 1.1c.5-.7.9-1.5.9-2.2A3.5 3.5 0 0 0 7.5 3.5zm8.2 1.2-1.3 1.3 3.6 3.6 1.3-1.3a1.5 1.5 0 0 0-2.1-2.1 1.5 1.5 0 0 0-.5.5zM13.2 7.2 5 15.4V19h3.6l8.2-8.2-3.6-3.6zM4 20.5h16v2H4v-2z"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10A1.5 1.5 0 0 1 18.5 17H13l-3.2 2.7a.7.7 0 0 1-1.1-.6V17H5.5A1.5 1.5 0 0 1 4 15.5v-10zM6 7v2h8V7H6zm0 4v2h5v-2H6z"
          />
        </svg>
      );
  }
}

function ContactSocialIcon({ kind }: { kind: string }) {
  switch (kind) {
    case 'x':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M13.92 10.68 20.1 3.5h-1.46l-5.36 6.23L8.98 3.5H3.5l6.48 9.44L3.5 20.5h1.46l5.67-6.59 4.53 6.59H20.5l-6.58-9.82zm-2.01 2.33-.66-.94L5.48 4.6h2.25l4.22 6.04.66.94 5.49 7.86h-2.25l-4.69-6.43z"
          />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M6.94 8.5H4.1V19.9h2.84V8.5zM5.52 4.1a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3zM19.9 19.9h-2.83v-5.54c0-1.32-.02-3.02-1.84-3.02-1.84 0-2.12 1.44-2.12 2.92v5.64H10.28V8.5h2.72v1.56h.04c.38-.72 1.3-1.48 2.68-1.48 2.86 0 3.39 1.88 3.39 4.33V19.9z"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M12 7.4A4.6 4.6 0 1 0 16.6 12 4.6 4.6 0 0 0 12 7.4zm0 7.6A3 3 0 1 1 15 12a3 3 0 0 1-3 3zm5.84-7.78a1.08 1.08 0 1 1-1.08-1.08 1.08 1.08 0 0 1 1.08 1.08zM12 4.7c-1.98 0-2.22.01-3 .04a4.9 4.9 0 0 0-1.63.3 3.24 3.24 0 0 0-1.86 1.86 4.9 4.9 0 0 0-.3 1.63c-.03.78-.04 1.02-.04 3s.01 2.22.04 3a4.9 4.9 0 0 0 .3 1.63 3.24 3.24 0 0 0 1.86 1.86 4.9 4.9 0 0 0 1.63.3c.78.03 1.02.04 3 .04s2.22-.01 3-.04a4.9 4.9 0 0 0 1.63-.3 3.24 3.24 0 0 0 1.86-1.86 4.9 4.9 0 0 0 .3-1.63c.03-.78.04-1.02.04-3s-.01-2.22-.04-3a4.9 4.9 0 0 0-.3-1.63 3.24 3.24 0 0 0-1.86-1.86 4.9 4.9 0 0 0-1.63-.3c-.78-.03-1.02-.04-3-.04zm0-1.6c2.02 0 2.27.01 3.06.04a6.5 6.5 0 0 1 2.15.4 4.84 4.84 0 0 1 2.77 2.77 6.5 6.5 0 0 1 .4 2.15c.03.79.04 1.04.04 3.06s-.01 2.27-.04 3.06a6.5 6.5 0 0 1-.4 2.15 4.84 4.84 0 0 1-2.77 2.77 6.5 6.5 0 0 1-2.15.4c-.79.03-1.04.04-3.06.04s-2.27-.01-3.06-.04a6.5 6.5 0 0 1-2.15-.4 4.84 4.84 0 0 1-2.77-2.77 6.5 6.5 0 0 1-.4-2.15C4.71 14.27 4.7 14.02 4.7 12s.01-2.27.04-3.06a6.5 6.5 0 0 1 .4-2.15A4.84 4.84 0 0 1 7.91 4.02a6.5 6.5 0 0 1 2.15-.4C10.85 3.59 11.1 3.58 13.12 3.58z"
          />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M22.5 7.7a3.1 3.1 0 0 0-2.18-2.2C18.5 5 12 5 12 5s-6.5 0-8.32.5A3.1 3.1 0 0 0 1.5 7.7 32.4 32.4 0 0 0 1 12a32.4 32.4 0 0 0 .5 4.3 3.1 3.1 0 0 0 2.18 2.2C5.5 19 12 19 12 19s6.5 0 8.32-.5a3.1 3.1 0 0 0 2.18-2.2A32.4 32.4 0 0 0 23 12a32.4 32.4 0 0 0-.5-4.3zM10.2 15.1V8.9L15.5 12l-5.3 3.1z"
          />
        </svg>
      );
    default:
      return null;
  }
}

function buildVerticalSlides(
  deckSlides: readonly Record<string, unknown>[],
  coverAccent: string,
  accentTone: 'health' | 'business' = 'health',
): Slide[] {
  return (deckSlides as VerticalDeckSlides).map((slide) => {
  // Business-only slide — not present on the Health deck union.
  if ((slide as { id: string }).id === 'useoffunds') {
    const funds = slide as unknown as {
      id: string;
      section: string;
      title: string;
      lede: string;
      note: string;
      timelineLabel: string;
      timelineUrl?: string;
      estimate: { value: string; label: string; sublabel?: string; detail: string };
      events: readonly { id: string; city: string; date: string }[];
    };
    return {
      id: funds.id,
      section: funds.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--funds">
          <header className="prosper-funds-head">
            <h1 className="prosper-title">{funds.title}</h1>
            <p className="prosper-funds-lede">{funds.lede}</p>
            <div className="prosper-funds-estimate">
              <div className="prosper-funds-estimate-main">
                <p className="prosper-funds-estimate-value">{funds.estimate.value}</p>
                <p className="prosper-funds-estimate-label">{funds.estimate.label}</p>
                {funds.estimate.sublabel ? (
                  <p className="prosper-funds-estimate-sublabel">{funds.estimate.sublabel}</p>
                ) : null}
              </div>
              <p className="prosper-funds-estimate-detail">{funds.estimate.detail}</p>
            </div>
            <p className="prosper-funds-note">{funds.note}</p>
          </header>

          <div className="prosper-funds-timeline" aria-label={funds.timelineLabel}>
            <div className="prosper-funds-timeline-heading">
              <p className="prosper-funds-timeline-label">{funds.timelineLabel}</p>
              {funds.timelineUrl ? (
                <a
                  className="prosper-funds-timeline-link"
                  href={funds.timelineUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {funds.timelineUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </a>
              ) : null}
            </div>
            <ol className="prosper-funds-events">
              {funds.events.map((event, index) => (
                <li key={event.id} className="prosper-funds-event">
                  <span className="prosper-funds-event-num" aria-hidden>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="prosper-funds-event-dot" aria-hidden />
                  <div className="prosper-funds-event-body">
                    <p className="prosper-funds-event-city">{event.city}</p>
                    <p className="prosper-funds-event-date">{event.date}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ),
    };
  }

  if (slide.id === 'cover') {
    const partners =
      'partners' in slide && Array.isArray(slide.partners)
        ? (slide.partners as { id: string; label: string; src: string }[])
        : [];
    const stage =
      'stage' in slide && typeof slide.stage === 'string' ? slide.stage : '';
    const tagline = 'tagline' in slide && typeof slide.tagline === 'string' ? slide.tagline : '';
    const loop = 'loop' in slide ? (slide.loop as ProductLoopData) : null;

    const headline =
      'headline' in slide && typeof slide.headline === 'string' ? slide.headline : '';
    const coverReceive =
      'coverReceive' in slide
        ? slide.coverReceive &&
          typeof slide.coverReceive === 'object' &&
          'src' in slide.coverReceive &&
          typeof (slide.coverReceive as { src: unknown }).src === 'string'
          ? (slide.coverReceive as { src: string; alt: string })
          : null
        : loop
          ? { src: loop.receive.src, alt: loop.receive.alt }
          : null;
    const coverCard =
      coverReceive && loop && 'backdrop' in loop.receive && loop.receive.backdrop
        ? loop.receive.backdrop
        : null;
    const coverSend =
      'coverSend' in slide &&
      slide.coverSend &&
      typeof slide.coverSend === 'object' &&
      'src' in slide.coverSend &&
      typeof (slide.coverSend as { src: unknown }).src === 'string'
        ? (slide.coverSend as { src: string; alt: string })
        : loop
          ? { src: loop.send.src, alt: loop.send.alt }
          : null;
    const coverBackdrop =
      'coverBackdrop' in slide &&
      slide.coverBackdrop &&
      typeof slide.coverBackdrop === 'object' &&
      'src' in slide.coverBackdrop &&
      typeof (slide.coverBackdrop as { src: unknown }).src === 'string'
        ? (slide.coverBackdrop as { src: string; alt: string })
        : null;
    const isBusinessCover = accentTone === 'business';
    const coverSendIsLaptop = Boolean(
      coverSend?.src && /macbook|laptop/i.test(coverSend.src),
    );

    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div
          className={[
            'pd-stack pd-stack--cover prosper-cover',
            isBusinessCover ? 'prosper-cover--business' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <div className="prosper-cover-brand">
            <div className="prosper-cover-lockup">
              <img
                className="prosper-cover-wordmark"
                src="/images/promo/aiweb-logo-black.png"
                alt="aiweb"
              />
              <span
                className={[
                  'prosper-cover-accent',
                  isBusinessCover ? 'prosper-cover-accent--business' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {coverAccent}
              </span>
            </div>
            {headline ? <p className="prosper-cover-headline">{headline}</p> : null}
            <p className="prosper-cover-tagline">{tagline}</p>
          </div>
          {loop ? (
            isBusinessCover ? (
              <div className="prosper-cover-visual">
                <div
                  className={[
                    'prosper-cover-phone-pair',
                    coverBackdrop ? 'prosper-cover-phone-pair--with-backdrop' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {coverBackdrop ? (
                    <img
                      className="prosper-cover-backdrop"
                      src={coverBackdrop.src}
                      alt={coverBackdrop.alt}
                    />
                  ) : null}
                  {coverSend ? (
                    <img
                      className={[
                        'prosper-cover-phone prosper-cover-phone--send',
                        coverSendIsLaptop ? 'prosper-cover-phone--laptop' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      src={coverSend.src}
                      alt={coverSend.alt}
                    />
                  ) : null}
                  {coverReceive ? (
                    <span className="prosper-cover-phone-wrap prosper-cover-phone-wrap--receive">
                      <img
                        className="prosper-cover-phone prosper-cover-phone--receive"
                        src={coverReceive.src}
                        alt={coverReceive.alt}
                      />
                    </span>
                  ) : null}
                  {coverCard ? (
                    <img
                      className="prosper-cover-calling-card"
                      src={coverCard.src}
                      alt={coverCard.alt}
                    />
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="prosper-cover-phones prosper-cover-phones--loop">
                <ProductLoop loop={loop} />
              </div>
            )
          ) : null}
          <div className="prosper-cover-foot">
            <ul className="prosper-cover-partners">
              {partners.map((partner) => (
                <li
                  key={partner.id}
                  className={`prosper-cover-partner prosper-cover-partner--${partner.id}`}
                >
                  <img src={partner.src} alt="" />
                  <span className="prosper-cover-partner-label">{partner.label}</span>
                </li>
              ))}
            </ul>
            {stage ? <p className="prosper-cover-stage">{stage}</p> : null}
          </div>
        </div>
      ),
    };
  }

  if (
    slide.id === 'founder' &&
    'portrait' in slide &&
    'highlights' in slide &&
    'employers' in slide
  ) {
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--founder">
          <figure className="prosper-founder-portrait">
            <img src={slide.portrait.src} alt={slide.portrait.alt} />
            {slide.portrait.note ? (
              <figcaption className="prosper-founder-note">{slide.portrait.note}</figcaption>
            ) : null}
          </figure>
          <div className="prosper-founder-copy">
            {'eyebrow' in slide && slide.eyebrow ? (
              <p className="prosper-founder-eyebrow">{slide.eyebrow as string}</p>
            ) : null}
            <h1 className="prosper-founder-title">{slide.title}</h1>
            <div className="prosper-founder-identity">
              {'headshot' in slide && slide.headshot ? (
                <img
                  className="prosper-founder-headshot"
                  src={(slide.headshot as { src: string; alt: string }).src}
                  alt={(slide.headshot as { src: string; alt: string }).alt}
                />
              ) : null}
              <p className="prosper-founder-name">{slide.name}</p>
              <p className="prosper-founder-role">{slide.role}</p>
              <p className="prosper-founder-company">{slide.company}</p>
            </div>
            <ul className="prosper-founder-highlights">
              {slide.highlights.map((item) => (
                <li key={item.text} className={`prosper-founder-highlight prosper-founder-highlight--${item.icon}`}>
                  <span className="prosper-founder-highlight-icon" aria-hidden>
                    <FounderHighlightIcon kind={item.icon} />
                  </span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="prosper-founder-lede">{slide.lede}</p>
            <blockquote className="prosper-founder-quote">
              <p>{slide.quote.text}</p>
              <footer>— {slide.quote.by}</footer>
            </blockquote>
            <ul className="prosper-founder-tags" aria-label="Places worked and programs">
              {slide.employers.map((employer) => (
                <li
                  key={employer.id}
                  className={`prosper-founder-tag prosper-founder-tag--${employer.id}`}
                  title={employer.label}
                >
                  <img src={employer.src} alt={employer.label} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    };
  }

  if (
    slide.id === 'problem' &&
    'layout' in slide &&
    slide.layout === 'business' &&
    'headline' in slide &&
    'headlineAccent' in slide &&
    'lede' in slide &&
    'prompt' in slide &&
    'metrics' in slide
  ) {
    const metrics = slide.metrics as readonly string[];
    const headline = slide.headline as string;
    const headlineAccent = slide.headlineAccent as string;
    const lede = slide.lede as string;
    const ledeStat =
      'ledeStat' in slide && typeof slide.ledeStat === 'string' ? slide.ledeStat : '';
    const ledeAttribution =
      'ledeAttribution' in slide && typeof slide.ledeAttribution === 'string'
        ? slide.ledeAttribution
        : '';
    const prompt = slide.prompt as string;
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--problem prosper-slide--problem-business">
          <div className="prosper-problem-biz-copy">
            <h1 className="prosper-problem-biz-headline">
              <span className="prosper-problem-biz-headline-line">{headline}</span>
              {headlineAccent ? (
                <span className="prosper-problem-biz-headline-accent">{headlineAccent}</span>
              ) : null}
            </h1>
            <p className="prosper-problem-biz-lede">
              {ledeStat ? (
                <span className="prosper-problem-biz-stat">{ledeStat}</span>
              ) : null}
              {ledeStat ? ' ' : null}
              {lede}
            </p>
            {ledeAttribution ? (
              <p className="prosper-problem-biz-lede-attribution">{ledeAttribution}</p>
            ) : null}
          </div>
          <div className="prosper-problem-biz-visual" aria-hidden>
            <div className="prosper-problem-biz-card prosper-problem-biz-card--prompt">
              <span className="prosper-problem-biz-prompt-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M5 6.75A2.75 2.75 0 0 1 7.75 4h8.5A2.75 2.75 0 0 1 19 6.75v6.5A2.75 2.75 0 0 1 16.25 16H12l-3.6 3.15c-.55.48-1.4.09-1.4-.65V16H7.75A2.75 2.75 0 0 1 5 13.25v-6.5Z"
                    fill="currentColor"
                  />
                  <circle cx="9" cy="10" r="1" fill="#fff" />
                  <circle cx="12" cy="10" r="1" fill="#fff" />
                  <circle cx="15" cy="10" r="1" fill="#fff" />
                </svg>
              </span>
              <span className="prosper-problem-biz-prompt-text">{prompt}</span>
            </div>
            <div className="prosper-problem-biz-card prosper-problem-biz-card--results">
              <ul className="prosper-problem-biz-rows">
                {[0, 1, 2].map((row) => (
                  <li key={row} className={`prosper-problem-biz-row prosper-problem-biz-row--${row}`}>
                    <span className="prosper-problem-biz-swatch" />
                    <span className="prosper-problem-biz-lines">
                      <span />
                      <span />
                    </span>
                  </li>
                ))}
              </ul>
              <span className="prosper-problem-biz-unknown">?</span>
            </div>
            <div className="prosper-problem-biz-card prosper-problem-biz-card--metrics">
              {metrics.map((metric) => (
                <div key={metric} className="prosper-problem-biz-metric">
                  <span className="prosper-problem-biz-metric-label">{metric}</span>
                  <span className="prosper-problem-biz-metric-mark">?</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    };
  }

  if (slide.id === 'problem' && 'images' in slide && 'summaryStat' in slide) {
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--problem">
          <div className="prosper-split-copy">
            <h1 className="prosper-title">{slide.title}</h1>
            <p className="prosper-summary-value">
              <span className="prosper-summary-arrow" aria-hidden>
                ↑
              </span>
              {slide.summaryStat.value}
            </p>
            <p className="prosper-summary prosper-summary--stat">
              <span className="prosper-summary-text prosper-summary-text--desktop">
                {slide.summaryStat.text}
              </span>
              {'textMobile' in slide.summaryStat && slide.summaryStat.textMobile ? (
                <span className="prosper-summary-text prosper-summary-text--mobile">
                  {slide.summaryStat.textMobile}
                </span>
              ) : null}
            </p>
          </div>
          <div className="prosper-problem-gallery">
            <div className="prosper-gallery-stage">
              <ul className="prosper-gallery-grid">
                {slide.images.map((image) => (
                  <li key={image.src}>
                    <figure>
                      <img src={image.src} alt={image.alt} />
                      <figcaption>{image.label}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              <div className="prosper-gallery-logos">
                <AssistantLogoRow assistants={slide.assistants} />
              </div>
            </div>
          </div>
        </div>
      ),
    };
  }

  if (
    (slide.id === 'solution' || slide.id === 'product') &&
    'layout' in slide &&
    slide.layout === 'business' &&
    'headlineBefore' in slide &&
    'headlineAccent' in slide &&
    'headlineAfter' in slide &&
    'number' in slide &&
    'lede' in slide &&
    'note' in slide &&
    'visual' in slide
  ) {
    const number =
      slide.number &&
      typeof slide.number === 'object' &&
      'areaCode' in slide.number &&
      'digits' in slide.number
        ? (slide.number as { areaCode: string; digits: string })
        : null;
    const visual = slide.visual as {
      src: string;
      alt: string;
      kind?: string;
      label?: string;
      labelIcon?: string;
    };
    const visualIsLaptop = visual.kind === 'laptop' || /macbook|laptop/i.test(visual.src);
    const headlineBefore = slide.headlineBefore as string;
    const headlineAccent = slide.headlineAccent as string;
    const headlineAfter = slide.headlineAfter as string;
    const lede = slide.lede as string;
    const ledePoints =
      'ledePoints' in slide && Array.isArray(slide.ledePoints)
        ? (slide.ledePoints as readonly (
            | string
            | {
                icon?: string;
                text: string;
                definition?: { term: string; pos?: string; body: string };
              }
          )[])
        : [];
    const hasHeadline = Boolean(
      headlineBefore.trim() || headlineAccent.trim() || headlineAfter.trim(),
    );
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--product prosper-slide--solution-business">
          <div className="prosper-solution-biz-copy">
            {hasHeadline ? (
              <h1 className="prosper-solution-biz-headline">
                <span>{headlineBefore}</span>
                <span className="prosper-solution-biz-headline-accent">{headlineAccent}</span>
                <span>{headlineAfter}</span>
              </h1>
            ) : null}
            {number ? (
              <p className="prosper-solution-biz-number" aria-label={`${number.areaCode}-${number.digits}`}>
                <span className="prosper-solution-biz-number-area">{number.areaCode}</span>
                <span className="prosper-solution-biz-number-sep">-</span>
                <span className="prosper-solution-biz-number-digits">{number.digits}</span>
              </p>
            ) : null}
            {lede ? <p className="prosper-solution-biz-lede">{lede}</p> : null}
            {ledePoints.length > 0 ? (
              <ul className="prosper-solution-biz-lede-points">
                {ledePoints.map((point) => {
                  const text = typeof point === 'string' ? point : point.text;
                  const icon = typeof point === 'string' ? '' : point.icon || '';
                  const definition =
                    typeof point === 'string' ? undefined : point.definition;
                  return (
                    <li
                      key={text}
                      className={definition ? 'prosper-solution-biz-lede-point--defined' : ''}
                    >
                      <div className="prosper-solution-biz-lede-point-row">
                        {icon === 'browser' ? (
                          <img
                            className="prosper-solution-biz-lede-icon"
                            src="/brand/browser/icon/aiweb-browser-mark.png"
                            alt=""
                            aria-hidden
                          />
                        ) : null}
                        {icon === 'hits' ? (
                          <span className="prosper-solution-biz-lede-icon prosper-solution-biz-lede-icon--hits" aria-hidden>
                            <svg viewBox="0 0 24 24" fill="none">
                              <path
                                d="M5 20v-7M12 20V8M19 20V3"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        ) : null}
                        <span>{text}</span>
                      </div>
                      {definition ? (
                        <p className="prosper-solution-biz-definition">
                          <span className="prosper-solution-biz-definition-term">
                            {definition.term}
                          </span>
                          {definition.pos ? (
                            <span className="prosper-solution-biz-definition-pos">
                              {definition.pos}
                            </span>
                          ) : null}
                          <span className="prosper-solution-biz-definition-body">
                            {definition.body}
                          </span>
                        </p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
          <figure
            className={[
              'prosper-solution-biz-visual',
              visualIsLaptop ? 'prosper-solution-biz-visual--laptop' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span
              className={[
                'prosper-solution-biz-phone-wrap',
                visualIsLaptop ? 'prosper-solution-biz-phone-wrap--laptop' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <img src={visual.src} alt={visual.alt} />
            </span>
            {visual.label ? (
              <figcaption className="prosper-solution-biz-visual-label">
                {visual.labelIcon === 'browser' ? (
                  <img
                    className="prosper-solution-biz-visual-label-icon"
                    src="/brand/browser/icon/aiweb-browser-mark.png"
                    alt=""
                    aria-hidden
                  />
                ) : null}
                {visual.labelIcon === 'hits' ? (
                  <span
                    className="prosper-solution-biz-visual-label-icon prosper-solution-biz-visual-label-icon--hits"
                    aria-hidden
                  >
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 20v-7M12 20V8M19 20V3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                ) : null}
                <span>{visual.label}</span>
              </figcaption>
            ) : null}
          </figure>
          {'noteIcon' in slide && slide.noteIcon ? (
            <div className="prosper-product-compat">
              <div className="prosper-product-compat-badges">
                {'statusNotes' in slide &&
                Array.isArray(slide.statusNotes) &&
                slide.statusNotes.length
                  ? slide.statusNotes.map(
                      (statusNote: {
                        text: string;
                        tone?: string;
                        icon: { src: string; label?: string };
                      }) => (
                        <p
                          key={statusNote.text}
                          className={[
                            'prosper-note',
                            'prosper-note--plugin',
                            statusNote.tone
                              ? `prosper-note--${statusNote.tone}`
                              : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          <img
                            className="prosper-note-plugin-icon"
                            src={statusNote.icon.src}
                            alt=""
                            aria-hidden
                          />
                          <span>{statusNote.text}</span>
                        </p>
                      ),
                    )
                  : null}
                <p className="prosper-note prosper-note--plugin">
                  <img
                    className="prosper-note-plugin-icon"
                    src={slide.noteIcon.src}
                    alt=""
                    aria-hidden
                  />
                  <span>{slide.note}</span>
                </p>
              </div>
              {'compatible' in slide && slide.compatible?.length ? (
                <div className="prosper-product-compat-also">
                  <p className="prosper-product-compat-label">Also compatible with</p>
                  <AssistantLogoRow assistants={slide.compatible} />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ),
    };
  }

  if (
    (slide.id === 'product' || slide.id === 'solution') &&
    'note' in slide &&
    ('lede' in slide || 'visual' in slide || 'loop' in slide)
  ) {
    const hasProductCopy =
      ('mascot' in slide && slide.mascot) ||
      ('lede' in slide && Boolean(slide.lede)) ||
      (!('noteIcon' in slide && slide.noteIcon) && 'note' in slide && slide.note);
    const hasProductTitle =
      ('phoneParts' in slide && slide.phoneParts) ||
      ('lede' in slide && Boolean(slide.lede));
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--product">
          {hasProductTitle ? (
            'phoneParts' in slide && slide.phoneParts ? (
              <ProsperPhoneExampleTitle
                as="h1"
                example={{
                  title: slide.title,
                  ...slide.phoneParts,
                }}
                className="prosper-title--product-slot"
              />
            ) : (
              <h1 className="prosper-title prosper-title--product prosper-title--product-slot">
                {slide.title}
              </h1>
            )
          ) : null}
          {hasProductCopy ? (
            <div className="prosper-product-copy">
              {'mascot' in slide && slide.mascot ? (
                <figure className="prosper-product-mascot">
                  <img src={slide.mascot.src} alt={slide.mascot.alt} />
                </figure>
              ) : null}
              {'lede' in slide && slide.lede ? (
                <p className="prosper-lede">{slide.lede}</p>
              ) : null}
              {!('noteIcon' in slide && slide.noteIcon) && 'note' in slide ? (
                <p className="prosper-note">{slide.note}</p>
              ) : null}
            </div>
          ) : null}
          {'visual' in slide && slide.visual ? (
            <figure
              className={[
                'prosper-product-visual',
                'prosper-product-visual--story',
                'kind' in slide.visual && slide.visual.kind === 'laptop'
                  ? 'prosper-product-visual--laptop'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <img src={slide.visual.src} alt={slide.visual.alt} />
            </figure>
          ) : 'loop' in slide && slide.loop ? (
            <ProductLoop loop={slide.loop} />
          ) : null}
          {'noteIcon' in slide && slide.noteIcon ? (
            <div className="prosper-product-compat">
              <p className="prosper-note prosper-note--plugin">
                <img
                  className="prosper-note-plugin-icon"
                  src={slide.noteIcon.src}
                  alt=""
                  aria-hidden
                />
                <span>{slide.note}</span>
              </p>
              {'compatible' in slide && slide.compatible?.length ? (
                <div className="prosper-product-compat-also">
                  <p className="prosper-product-compat-label">Also compatible with</p>
                  <AssistantLogoRow assistants={slide.compatible} />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ),
    };
  }

  if (slide.id === 'howitworks' && 'diagram' in slide && slide.diagram) {
    const diagram = slide.diagram as {
      kind?: string;
      center?: HowItWorksLoopCenter;
      steps?: readonly HowItWorksLoopStep[];
      src?: string;
      alt?: string;
    };
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--howitworks prosper-slide--howitworks-diagram">
          <header className="prosper-sta-head">
            <h1 className="prosper-title">{slide.title}</h1>
          </header>
          {diagram.kind === 'loop' && diagram.steps?.length ? (
            <HowItWorksLoopDiagram center={diagram.center} steps={diagram.steps} />
          ) : diagram.src ? (
            <figure className="prosper-hiw-diagram prosper-hiw-diagram--image">
              <img src={diagram.src} alt={diagram.alt || ''} />
            </figure>
          ) : null}
        </div>
      ),
    };
  }

  if (slide.id === 'howitworks' && 'chat' in slide) {
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--howitworks prosper-slide--howitworks-chat">
          <header className="prosper-sta-head">
            <h1 className="prosper-title">{slide.title}</h1>
          </header>
          <ProsperHowItWorksChat chat={slide.chat} />
        </div>
      ),
    };
  }

  if (
    slide.id === 'competition' &&
    'categories' in slide &&
    'channels' in slide &&
    'objection' in slide
  ) {
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--competition">
          <header className="prosper-competition-head">
            <h1 className="prosper-title">{slide.title}</h1>
          </header>

          <div className="prosper-competition-table" role="table" aria-label="Competitive landscape">
            <div className="prosper-competition-row prosper-competition-row--head" role="row">
              <span role="columnheader">Category</span>
              <span role="columnheader">Major competitors</span>
              <div
                className="prosper-competition-channels"
                role="columnheader"
                aria-label={slide.channels.map((channel) => channel.label).join(', ')}
              >
                {slide.channels.map((channel) => (
                  <span key={channel.id} className="prosper-competition-channel" title={channel.label}>
                    <img src={channel.src} alt={channel.label} />
                  </span>
                ))}
              </div>
            </div>
            {slide.categories.map((category) => (
              <div key={category.name} className="prosper-competition-row" role="row">
                <span className="prosper-competition-category" role="cell">
                  {category.name}
                </span>
                <ul className="prosper-competition-logos" role="cell">
                  {category.competitors.map((competitor) => (
                    <li key={competitor.id}>
                      <img src={competitor.src} alt="" />
                      <span>{competitor.label}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className="prosper-competition-marks"
                  role="cell"
                  aria-label={`${category.name} channel coverage`}
                >
                  {slide.channels.map((channel, index) => {
                    const covered = category.reach[index] === true;
                    return (
                      <span
                        key={channel.id}
                        className={
                          covered
                            ? 'prosper-competition-mark prosper-competition-mark--yes'
                            : 'prosper-competition-mark prosper-competition-mark--no'
                        }
                        title={`${channel.label}: ${covered ? 'Yes' : 'No'}`}
                        aria-label={`${channel.label}: ${covered ? 'Yes' : 'No'}`}
                      >
                        {covered ? '✓' : '✕'}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <section className="prosper-competition-objection" aria-label="Investor question">
            <h2 className="prosper-competition-question">{slide.objection.question}</h2>
            <div className="prosper-competition-observations">
              {slide.objection.observations.map((item) => (
                <article key={item.label}>
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      ),
    };
  }

  if (slide.id === 'whynow' && 'stat' in slide && 'photo' in slide) {
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--whynow">
          <header className="prosper-whynow-head">
            <h1 className="prosper-whynow-title">{slide.title}</h1>
            <p className="prosper-whynow-subhead">{slide.subhead}</p>
          </header>

          <div className="prosper-whynow-main">
            <div className="prosper-whynow-stat">
              <p className="prosper-whynow-value">{slide.stat.value}</p>
              <p className="prosper-whynow-stat-text">{slide.stat.text}</p>
              <p className="prosper-whynow-trend">{slide.stat.trend}</p>
            </div>
            <figure className="prosper-whynow-photo">
              <img src={slide.photo.src} alt={slide.photo.alt} />
            </figure>
          </div>

          <footer className="prosper-whynow-foot">
            <p className="prosper-whynow-close">{slide.close}</p>
            <p className="prosper-whynow-source">
              <a href={slide.source.href} target="_blank" rel="noopener noreferrer">
                {slide.source.label}
              </a>
            </p>
          </footer>
        </div>
      ),
    };
  }

  if (slide.id === 'market' && 'layers' in slide && 'lede' in slide && 'note' in slide) {
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--market">
          <header className="prosper-market-head">
            <h1 className="prosper-title">{slide.title}</h1>
            <p className="prosper-lede prosper-market-lede">{slide.lede}</p>
          </header>

          <div className="prosper-market-stage">
            <div className="prosper-market-rings" aria-hidden>
              <div className="prosper-market-ring prosper-market-ring--tam">
                <span>TAM</span>
              </div>
              <div className="prosper-market-ring prosper-market-ring--sam">
                <span>SAM</span>
              </div>
              <div className="prosper-market-ring prosper-market-ring--som">
                <span>SOM</span>
              </div>
            </div>

            <ol className="prosper-market-layers" aria-label="TAM, SAM, and SOM">
              {slide.layers.map((layer) => (
                <li
                  key={layer.tier}
                  className={`prosper-market-layer prosper-market-layer--${layer.tier.toLowerCase()}`}
                >
                  <p className="prosper-market-tier">{layer.tier}</p>
                  <p className="prosper-market-value">{layer.value}</p>
                  <p className="prosper-market-label">{layer.label}</p>
                  <p className="prosper-market-detail">{layer.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <p className="prosper-market-note">{slide.note}</p>
        </div>
      ),
    };
  }

  if (slide.id === 'model' && 'plans' in slide && 'lede' in slide && 'note' in slide) {
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--revenue">
          <header className="prosper-revenue-head">
            <h1 className="prosper-title">{slide.title}</h1>
            <p className="prosper-lede prosper-revenue-lede">{slide.lede}</p>
          </header>

          <div className="prosper-revenue-plans" aria-label="Revenue plans">
            {slide.plans.map((plan) => {
              const badge =
                'badge' in plan && plan.badge
                  ? plan.badge
                  : plan.recommended
                    ? 'Recommended'
                    : null;
              return (
              <article
                key={plan.id}
                className={[
                  'prosper-revenue-plan',
                  plan.recommended ? 'prosper-revenue-plan--recommended' : '',
                  badge ? 'prosper-revenue-plan--badged' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {badge ? (
                  <span className="prosper-revenue-badge">{badge}</span>
                ) : null}
                <header className="prosper-revenue-plan-head">
                  <h2 className="prosper-revenue-plan-name">
                    {plan.name}{' '}
                    <span className="prosper-revenue-plan-price">{plan.price}</span>
                  </h2>
                  <p className="prosper-revenue-plan-audience">
                    <span>{plan.audience}</span>
                  </p>
                </header>
                <ul className="prosper-revenue-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="prosper-revenue-check" aria-hidden>
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
              );
            })}
          </div>

          <aside className="prosper-revenue-note">
            <span className="prosper-revenue-note-icon" aria-hidden>
              <svg viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M12 3.2c2.4 3.1 4.6 4.4 7.2 5.2-2.6.8-4.8 2.1-7.2 5.2-2.4-3.1-4.6-4.4-7.2-5.2 2.6-.8 4.8-2.1 7.2-5.2z"
                />
                <path
                  fill="currentColor"
                  d="M12 13.4c1.4 1.8 2.7 2.5 4.2 3-1.5.5-2.8 1.2-4.2 3-1.4-1.8-2.7-2.5-4.2-3 1.5-.5 2.8-1.2 4.2-3z"
                  opacity="0.55"
                />
              </svg>
            </span>
            <p>{slide.note}</p>
          </aside>
        </div>
      ),
    };
  }

  if (slide.id === 'roadmap' && 'phases' in slide && 'trustGates' in slide) {
    const traction =
      'traction' in slide &&
      slide.traction &&
      typeof slide.traction === 'object' &&
      'nodes' in slide.traction
        ? (slide.traction as {
            label?: string;
            summary?: { label: string; value: string; detail: string };
            nodes: readonly {
              id: string;
              when: string;
              current?: boolean;
              points?: readonly string[];
            }[];
          })
        : null;
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--roadmap">
          <header className="prosper-roadmap-head">
            <h1 className="prosper-title">{slide.title}</h1>
            <p className="prosper-lede prosper-roadmap-lede">{slide.lede}</p>
          </header>

          <div className="prosper-roadmap-body">
            {traction?.nodes?.length ? (
              <div className="prosper-roadmap-track prosper-roadmap-track--traction">
                <div className="prosper-roadmap-track-head">
                  {traction.label ? (
                    <p className="prosper-roadmap-track-label">{traction.label}</p>
                  ) : null}
                  {traction.summary ? (
                    <p className="prosper-roadmap-traction-summary">
                      <span className="prosper-roadmap-traction-summary-label">
                        {traction.summary.label}
                      </span>
                      <strong className="prosper-roadmap-traction-summary-value">
                        {traction.summary.value}
                      </strong>
                      {traction.summary.detail ? (
                        <span className="prosper-roadmap-traction-summary-detail">
                          {traction.summary.detail}
                        </span>
                      ) : null}
                    </p>
                  ) : null}
                </div>
                <ol className="prosper-roadmap-timeline" aria-label="Traction timeline">
                  {traction.nodes.map((node) => (
                    <li
                      key={node.id}
                      className={
                        node.current
                          ? 'prosper-roadmap-node prosper-roadmap-node--current'
                          : 'prosper-roadmap-node'
                      }
                    >
                      <span className="prosper-roadmap-dot" aria-hidden />
                      <span className="prosper-roadmap-when">{node.when}</span>
                      {node.points?.length ? (
                        <ul className="prosper-roadmap-traction-points">
                          {node.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            <div className="prosper-roadmap-track prosper-roadmap-track--roadmap">
              <p className="prosper-roadmap-track-label">Roadmap</p>
              <ol className="prosper-roadmap-timeline" aria-label="Roadmap timeline">
                {slide.phases.map((phase) => (
                  <li
                    key={phase.id}
                    className={
                      phase.current
                        ? 'prosper-roadmap-node prosper-roadmap-node--current'
                        : 'prosper-roadmap-node'
                    }
                  >
                    <span className="prosper-roadmap-dot" aria-hidden />
                    <span className="prosper-roadmap-when">{phase.when}</span>
                  </li>
                ))}
              </ol>
            </div>

            <ol className="prosper-roadmap-phases" aria-label="Roadmap phases">
              {slide.phases.map((phase) => (
                <li
                  key={phase.id}
                  className={
                    phase.current
                      ? 'prosper-roadmap-phase prosper-roadmap-phase--current'
                      : 'prosper-roadmap-phase'
                  }
                >
                  <p className="prosper-roadmap-number">{phase.number}</p>
                  <h2 className="prosper-roadmap-phase-title">{phase.title}</h2>
                  <p className="prosper-roadmap-focus">{phase.focus}</p>
                  <ul className="prosper-roadmap-points">
                    {phase.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="prosper-roadmap-status">{phase.status}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="prosper-roadmap-gates" aria-label={slide.trustGates.label}>
            <p className="prosper-roadmap-gates-label">{slide.trustGates.label}</p>
            <p className="prosper-roadmap-gates-path">
              {slide.trustGates.path.map((step, index) => (
                <span key={step}>
                  {index > 0 ? (
                    <span className="prosper-roadmap-gates-arrow" aria-hidden>
                      →
                    </span>
                  ) : null}
                  <strong>{step}</strong>
                </span>
              ))}
            </p>
            <p className="prosper-roadmap-gates-note">{slide.trustGates.disclaimer}</p>
          </aside>
        </div>
      ),
    };
  }

  if (slide.id === 'contact' && 'socials' in slide && 'logo' in slide) {
    return {
      id: slide.id,
      section: slide.section,
      render: () => (
        <div className="pd-stack prosper-slide prosper-slide--contact">
          <header className="prosper-contact-brand">
            <img
              className="prosper-contact-logo"
              src={slide.logo.src}
              alt={slide.logo.alt}
            />
            <p className="prosper-contact-company">{slide.company}</p>
            <p className="prosper-contact-founder">{slide.founder}</p>
          </header>

          <div className="prosper-contact-channels">
            <a
              className="prosper-contact-link"
              href={`https://${slide.site}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {slide.site}
            </a>
            <a className="prosper-contact-link" href={`mailto:${slide.email}`}>
              {slide.email}
            </a>
          </div>

          <ul className="prosper-contact-socials" aria-label="Social media">
            {slide.socials.map((social) => (
              <li key={social.id}>
                <a
                  className="prosper-contact-social"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="prosper-contact-social-icon" aria-hidden>
                    <ContactSocialIcon kind={social.id} />
                  </span>
                  <span className="prosper-contact-social-meta">
                    <span className="prosper-contact-social-label">{social.label}</span>
                    <span className="prosper-contact-social-handle">{social.handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ),
    };
  }

  const _exhaustive: never = slide;
  throw new Error(`Unhandled Prosper slide: ${JSON.stringify(_exhaustive)}`);
  });
}

export function VerticalPitchDeckPage({
  coverAccent,
  brandName,
  documentTitle,
  accentTone = 'health',
  deckSlides = PROSPER_DECK_SLIDES,
}: VerticalPitchDeckProps) {
  const slides = useMemo(
    () => buildVerticalSlides(deckSlides, coverAccent, accentTone),
    [accentTone, coverAccent, deckSlides],
  );
  const contentSlideCount = Math.max(slides.length - 1, 1);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(1 / Math.max(slides.length, 1));
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const scrollingRef = useRef(false);
  const wheelLock = useRef(false);

  const scrollTo = useCallback((i: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, i));
    const el = sectionRefs.current[clamped];
    const scroller = scrollRef.current;
    if (!el || !scroller) return;
    scrollingRef.current = true;
    scroller.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    setIndex(clamped);
    window.setTimeout(() => {
      scrollingRef.current = false;
    }, 700);
  }, [slides.length]);

  const next = useCallback(() => scrollTo(index + 1), [index, scrollTo]);
  const prev = useCallback(() => scrollTo(index - 1), [index, scrollTo]);

  useEffect(() => {
    document.title = documentTitle;
    document.documentElement.classList.add('pd-html');
    return () => {
      document.title = DEFAULT_PAGE_TITLE;
      document.documentElement.classList.remove('pd-html');
    };
  }, [documentTitle]);

  useEffect(() => {
    const scroller = scrollRef.current;
    const sections = sectionRefs.current.filter(Boolean) as HTMLElement[];
    if (!scroller || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollingRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible?.target) return;
        const i = sections.indexOf(visible.target as HTMLElement);
        if (i >= 0) setIndex(i);
      },
      { root: scroller, threshold: [0.45, 0.65, 0.85] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    function onScroll() {
      const max = scroller!.scrollHeight - scroller!.clientHeight;
      const p = max > 0 ? scroller!.scrollTop / max : 0;
      setProgress(Math.min(1, Math.max(0, p)));
    }
    onScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    function onWheel(e: WheelEvent) {
      if (Math.abs(e.deltaY) < 8) return;
      e.preventDefault();
      if (wheelLock.current || scrollingRef.current) return;
      wheelLock.current = true;
      if (e.deltaY > 0) next();
      else prev();
      window.setTimeout(() => {
        wheelLock.current = false;
      }, 750);
    }
    scroller.addEventListener('wheel', onWheel, { passive: false });
    return () => scroller.removeEventListener('wheel', onWheel);
  }, [next, prev]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowRight' ||
        e.key === 'PageDown' ||
        e.key === ' '
      ) {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollTo(slides.length - 1);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, scrollTo, slides.length]);

  return (
    <div className="pd-root pd-root--vertical prosper-root">
      <div className="pd-scroll" ref={scrollRef}>
        {slides.map((s, i) => {
          const isCover = i === 0;
          const pageNum = i;
          return (
            <section
              key={s.id}
              id={`pd-${s.id}`}
              ref={(el) => {
                sectionRefs.current[i] = el;
              }}
              className={['pd-panel', isCover ? 'pd-panel--cover pd-panel--cover-bg' : '']
                .filter(Boolean)
                .join(' ')}
              aria-label={isCover ? s.section : `Slide ${pageNum}: ${s.section}`}
            >
              <div className="pd-panel-inner">{s.render()}</div>
              <footer className={`pd-chrome${isCover ? ' pd-chrome--cover' : ''}`}>
                <div className="pd-chrome-brand">
                  <Link className="pd-chrome-name" to="/pitchdeck">
                    {brandName}
                  </Link>
                  <span className="pd-chrome-dot" aria-hidden>
                    ·
                  </span>
                  <span className="pd-chrome-meta pd-chrome-url">theaiwebcompany.com</span>
                </div>
                <p className="pd-chrome-section">{isCover ? '' : s.section}</p>
                {isCover ? (
                  <p className="pd-counter pd-counter--cover" aria-hidden="true" />
                ) : (
                  <p className="pd-counter">
                    <span className="pd-counter-curr">{String(pageNum).padStart(2, '0')}</span>
                    <span className="pd-counter-sep" aria-hidden>
                      /
                    </span>
                    <span className="pd-counter-total">
                      {String(contentSlideCount).padStart(2, '0')}
                    </span>
                  </p>
                )}
              </footer>
            </section>
          );
        })}
      </div>
      <div className="pd-progress" aria-hidden>
        <div className="pd-progress-bar" style={{ width: `${Math.max(progress, 0.04) * 100}%` }} />
      </div>
    </div>
  );
}

export function ProsperPitchDeckPage() {
  return (
    <VerticalPitchDeckPage
      coverAccent="For Health"
      brandName="AIWEB for Health"
      documentTitle="AIWEB — Health Pitch Deck"
      deckSlides={PROSPER_DECK_SLIDES}
    />
  );
}
