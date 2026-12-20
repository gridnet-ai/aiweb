import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PHIZZY_FILMS, phizzyFilmPath } from '@/lib/phizzyFilms';

const IN_VIEW = 0.45;

export function PhizzyFilmsSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const videos = Array.from(root.querySelectorAll('video'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ratios = new Map<HTMLVideoElement, number>();
    let pinned: HTMLVideoElement | null = null;

    const playOnly = (target: HTMLVideoElement | null) => {
      videos.forEach((video) => {
        if (video === target) {
          if (video.paused) void video.play().catch(() => undefined);
          return;
        }
        if (!video.paused) video.pause();
      });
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
      pinned = video;
      playOnly(video);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      onTap(event);
    };

    videos.forEach((video) => {
      observer.observe(video);
      video.addEventListener('click', onTap);
      video.addEventListener('keydown', onKey);
    });

    return () => {
      observer.disconnect();
      videos.forEach((video) => {
        video.removeEventListener('click', onTap);
        video.removeEventListener('keydown', onKey);
        video.pause();
      });
    };
  }, []);

  return (
    <section ref={rootRef} className="lv2p-phizzy" aria-label="Phizzy films">
      {PHIZZY_FILMS.map((film) => (
        <figure key={film.id} className="lv2p-phizzy-film">
          {film.id === 'gen1' ? null : <figcaption className="lv2p-phizzy-title">{film.title}</figcaption>}
          <video
            className={film.id === 'gen1' ? 'lv2p-phizzy-video lv2p-phizzy-video--gen1' : 'lv2p-phizzy-video'}
            muted
            loop
            playsInline
            preload="metadata"
            poster={film.poster}
            tabIndex={0}
            aria-label={`${film.label} Tap to play.`}
          >
            <source src={film.src} type="video/mp4" />
          </video>
          <Link
            className="lv2p-phizzy-link"
            to={phizzyFilmPath(film.slug)}
            aria-label={`Learn more about ${film.title}`}
          >
            Learn more
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
          </Link>
        </figure>
      ))}
    </section>
  );
}
