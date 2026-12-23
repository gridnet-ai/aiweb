import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PHIZZY_FILMS } from '@/lib/phizzyFilms';
import '@/styles/siteWelcome.css';

const GEN1 = PHIZZY_FILMS[0];
const FADE_MS = 720;

type WelcomePhase = 'welcome' | 'leaving' | 'site';

function sampleWelcomeVideoBackground(video: HTMLVideoElement): string | null {
  if (video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 36;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const reds: number[] = [];
  const greens: number[] = [];
  const blues: number[] = [];
  for (let y = 0; y < canvas.height; y += 1) {
    for (let x = 0; x < canvas.width; x += 1) {
      const onEdge = x < 5 || x >= canvas.width - 5 || y < 5 || y >= canvas.height - 5;
      if (!onEdge) continue;
      const pixel = ctx.getImageData(x, y, 1, 1).data;
      if (pixel[0] < 240 || pixel[1] < 240 || pixel[2] < 230) continue;
      reds.push(pixel[0]);
      greens.push(pixel[1]);
      blues.push(pixel[2]);
    }
  }
  if (reds.length === 0) return null;
  const median = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
  };
  return `rgb(${median(reds)}, ${median(greens)}, ${median(blues)})`;
}

export function SiteWelcomeGate({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<WelcomePhase>('welcome');
  const [welcomeBg, setWelcomeBg] = useState('#fefefc');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (phase === 'site') return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'welcome') return;
    const video = videoRef.current;
    if (!video) return;

    video.playsInline = true;
    video.volume = 1;
    video.muted = false;

    const playWithSound = async () => {
      try {
        await video.play();
      } catch {
        video.muted = true;
        await video.play().catch(() => undefined);
      }
    };

    void playWithSound();

    const applyVideoBackground = () => {
      const color = sampleWelcomeVideoBackground(video);
      if (!color) return;
      setWelcomeBg(color);
    };

    video.addEventListener('loadeddata', applyVideoBackground);
    video.addEventListener('seeked', applyVideoBackground);
    applyVideoBackground();
    const timer = window.setInterval(applyVideoBackground, 800);

    return () => {
      video.removeEventListener('loadeddata', applyVideoBackground);
      video.removeEventListener('seeked', applyVideoBackground);
      window.clearInterval(timer);
    };
  }, [phase]);

  const enableSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    if (video.paused) void video.play().catch(() => undefined);
  };

  const enterSite = () => {
    if (phase !== 'welcome') return;
    enableSound();
    setPhase('leaving');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      videoRef.current?.pause();
      setPhase('site');
    }, reduce ? 0 : FADE_MS);
  };

  const showWelcome = phase !== 'site';
  const showSite = phase !== 'welcome';

  return (
    <>
      {showSite ? (
        <div className={`site-welcome-page${phase === 'leaving' ? ' is-entering' : ''}`}>{children}</div>
      ) : null}
      {showWelcome ? (
        <div
          className={`site-welcome${phase === 'leaving' ? ' is-leaving' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome"
          onPointerDown={enableSound}
          style={{ background: welcomeBg }}
        >
          <div className="site-welcome-stage">
            <video
              ref={videoRef}
              className="site-welcome-video"
              autoPlay
              loop
              playsInline
              preload="auto"
              aria-label={GEN1.label}
              style={{ background: welcomeBg }}
            >
              <source src={GEN1.src} type="video/mp4" />
            </video>
          </div>
          <button type="button" className="site-welcome-enter" onClick={enterSite} autoFocus>
            Get busy with Phizzy
          </button>
        </div>
      ) : null}
    </>
  );
}
