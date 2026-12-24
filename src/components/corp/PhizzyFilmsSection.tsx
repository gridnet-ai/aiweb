import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import {
  PHIZZY_HOMEPAGE_FILMS,
  PHIZZY_INDUSTRY_FILMS,
  phizzyFilmPath,
  usesGen1ProductFilm,
  type PhizzyFilm,
} from '@/lib/phizzyFilms';
import { PhizzyWaitlistSection } from '@/components/corp/PhizzyWaitlist';

const IN_VIEW = 0.45;

const GEN1_BANNERS = [
  {
    src: '/corporate/phizzy/phizzy-g1-fast-ai-wifi.jpg',
    alt: 'Phizzy G1 Physical Ai Agent with fast Ai-WiFi for 70+ devices.',
    width: 1024,
    height: 419,
  },
  {
    src: '/corporate/phizzy/phizzy-g1-ai-wifi-anywhere-model-routing.webp',
    alt: 'Phizzy G1 Physical Ai Agent travel router with Ai-WiFi anywhere and AI model routing.',
    width: 1024,
    height: 419,
  },
  {
    src: '/corporate/phizzy/phizzy-g1-it-agent-team.webp',
    alt: 'Phizzy G1 Physical Ai Agent as your network’s IT team, with IT Manager, Help Desk, and IT Security agents.',
    width: 1024,
    height: 419,
  },
  {
    src: '/corporate/phizzy/phizzy-g1-connection-options.webp',
    alt: 'Phizzy G1 Physical Ai Agent connection options: Mobile Hotspot Sharing, USB Internet Dongle, and Portable Wi-Fi.',
    width: 1024,
    height: 419,
  },
  {
    src: '/corporate/phizzy/phizzy-g1-6-in-1-multi-mode.webp',
    alt: 'Phizzy G1 Physical Ai Agent 6-in-1 Multi-Mode: Router / Access Point, WISP / Extender, Client Mode, and Mesh.',
    width: 1024,
    height: 419,
  },
  {
    src: '/corporate/phizzy/phizzy-g1-usb-sharing.webp',
    alt: 'Phizzy G1 Physical Ai Agent sharing files from a USB drive over Ai-WiFi.',
    width: 1024,
    height: 419,
  },
] as const;

export function PhizzyFilmsSection({
  films = PHIZZY_HOMEPAGE_FILMS,
  showLeadWaitlist = true,
  label = 'Phizzy films',
}: {
  films?: readonly PhizzyFilm[];
  showLeadWaitlist?: boolean;
  label?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const soundOnRef = useRef(false);
  const activeIdRef = useRef<string | null>(null);
  const playFilmRef = useRef<(video: HTMLVideoElement, withSound: boolean) => void>(() => undefined);
  const businessClipReadyRef = useRef(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [businessClipIndex, setBusinessClipIndex] = useState(0);
  const businessClip = PHIZZY_INDUSTRY_FILMS[businessClipIndex] ?? PHIZZY_INDUSTRY_FILMS[0];

  soundOnRef.current = soundOn;
  activeIdRef.current = activeId;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const videos = Array.from(root.querySelectorAll('video'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ratios = new Map<HTMLVideoElement, number>();
    let pinned: HTMLVideoElement | null = null;

    const filmId = (video: HTMLVideoElement) => video.dataset.filmId ?? null;

    const setActive = (id: string | null) => {
      activeIdRef.current = id;
      setActiveId(id);
    };

    const hush = (video: HTMLVideoElement) => {
      video.pause();
      video.muted = true;
    };

    const enforceSolo = (target: HTMLVideoElement | null) => {
      videos.forEach((video) => {
        if (video !== target) hush(video);
      });
    };

    const playOnly = (target: HTMLVideoElement | null) => {
      enforceSolo(target);
      setActive(target ? filmId(target) : null);

      if (!target) return;

      target.muted = !soundOnRef.current;
      target.volume = 1;
      void target.play().then(() => {
        if (activeIdRef.current !== filmId(target)) {
          hush(target);
          return;
        }
        enforceSolo(target);
        target.muted = !soundOnRef.current;
        if (target.paused) void target.play().catch(() => undefined);
      }).catch(() => undefined);
    };

    playFilmRef.current = (video, withSound) => {
      if (withSound) {
        soundOnRef.current = true;
        setSoundOn(true);
      }
      pinned = video;
      playOnly(video);
    };

    const visibleEnough = (video: HTMLVideoElement) => (ratios.get(video) ?? 0) >= IN_VIEW;

    const mostVisible = () => {
      let best: HTMLVideoElement | null = null;
      let bestRatio = IN_VIEW;
      for (const video of videos) {
        const ratio = ratios.get(video) ?? 0;
        if (ratio > bestRatio || (ratio === bestRatio && ratio >= IN_VIEW && !best)) {
          best = video;
          bestRatio = ratio;
        }
      }
      return best;
    };

    const sync = () => {
      if (pinned && !visibleEnough(pinned)) pinned = null;
      if (pinned) {
        playOnly(pinned);
        return;
      }
      if (reduce.matches) {
        playOnly(null);
        return;
      }
      playOnly(mostVisible());
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          ratios.set(video, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        sync();
      },
      { threshold: [0, 0.25, 0.45, 0.7, 1] },
    );

    const onTap = (event: Event) => {
      const video = event.currentTarget as HTMLVideoElement;
      playFilmRef.current(video, true);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      onTap(event);
    };

    const onPlay = (event: Event) => {
      const video = event.currentTarget as HTMLVideoElement;
      if (filmId(video) !== activeIdRef.current) {
        hush(video);
        return;
      }
      enforceSolo(video);
      video.muted = !soundOnRef.current;
    };

    videos.forEach((video) => {
      video.pause();
      video.muted = true;
      video.volume = 1;
      observer.observe(video);
      video.addEventListener('click', onTap);
      video.addEventListener('keydown', onKey);
      video.addEventListener('play', onPlay);
      video.addEventListener('playing', onPlay);
    });

    return () => {
      observer.disconnect();
      videos.forEach((video) => {
        video.removeEventListener('click', onTap);
        video.removeEventListener('keydown', onKey);
        video.removeEventListener('play', onPlay);
        video.removeEventListener('playing', onPlay);
        hush(video);
      });
    };
  }, [films]);

  useEffect(() => {
    if (!businessClipReadyRef.current) {
      businessClipReadyRef.current = true;
      return;
    }
    const video = rootRef.current?.querySelector<HTMLVideoElement>('video[data-film-id="business"]');
    if (!video) return;
    video.load();
    if (activeIdRef.current !== 'business') return;
    playFilmRef.current(video, soundOnRef.current);
  }, [businessClipIndex]);

  const toggleSound = (filmId: string) => {
    const root = rootRef.current;
    const video = root?.querySelector<HTMLVideoElement>(`video[data-film-id="${filmId}"]`);
    if (!video) return;
    if (soundOn && activeId === filmId) {
      soundOnRef.current = false;
      setSoundOn(false);
      root?.querySelectorAll('video').forEach((item) => {
        item.muted = true;
      });
      return;
    }
    playFilmRef.current(video, true);
  };

  return (
    <section ref={rootRef} className="lv2p-phizzy" aria-label={label}>
      {films.map((film, index) => {
        const playback = film.id === 'business' && businessClip ? businessClip : film;
        return (
        <div key={film.id} className="lv2p-phizzy-block">
          <figure className="lv2p-phizzy-film">
            {film.id === 'gen1' ? null : (
              <figcaption className="lv2p-phizzy-title">
                <Link to={phizzyFilmPath(film.slug)}>{film.pageTitle}</Link>
              </figcaption>
            )}
            <div className="lv2p-phizzy-stage">
              <video
                className={usesGen1ProductFilm(playback) ? 'lv2p-phizzy-video lv2p-phizzy-video--gen1' : 'lv2p-phizzy-video'}
                data-film-id={film.id}
                muted={!(soundOn && activeId === film.id)}
                loop={film.id !== 'business'}
                playsInline
                preload="metadata"
                poster={playback.poster}
                tabIndex={0}
                aria-label={`${playback.label} Tap to play with sound.`}
                onEnded={
                  film.id === 'business'
                    ? () =>
                        setBusinessClipIndex(
                          (current) => (current + 1) % PHIZZY_INDUSTRY_FILMS.length,
                        )
                    : undefined
                }
              >
                <source src={playback.src} type="video/mp4" />
              </video>
              <button
                type="button"
                className="lv2p-phizzy-sound"
                aria-pressed={soundOn && activeId === film.id}
                aria-label={soundOn && activeId === film.id ? `Mute ${film.title}` : `Play ${film.title} with sound`}
                onClick={() => toggleSound(film.id)}
              >
                {soundOn && activeId === film.id ? (
                  <Volume2 size={18} strokeWidth={2.25} aria-hidden />
                ) : (
                  <VolumeX size={18} strokeWidth={2.25} aria-hidden />
                )}
              </button>
            </div>
            <Link
              className="lv2p-phizzy-link"
              to={phizzyFilmPath(film.slug)}
              aria-label={`Learn more about ${film.pageTitle}`}
            >
              Learn more
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </Link>
          </figure>
          {film.id === 'gen1' ? (
            <div className="lv2p-phizzy-banners">
              {GEN1_BANNERS.map((banner) => (
                <img
                  key={banner.src}
                  className="lv2p-phizzy-banner"
                  src={banner.src}
                  alt={banner.alt}
                  width={banner.width}
                  height={banner.height}
                />
              ))}
            </div>
          ) : null}
          {showLeadWaitlist && index === 0 ? (
            <PhizzyWaitlistSection
              source="homepage-phizzy-gen1"
              lede="Be first in line for Phizzy Gen1. Leave your email and we’ll welcome you to the list."
            />
          ) : null}
        </div>
        );
      })}
    </section>
  );
}
