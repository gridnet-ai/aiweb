import { useEffect, useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { AiWifiRouterSection } from '@/components/corp/AiWifiRouterSection';
import { getPhizzyFilm, phizzyFilmPath } from '@/lib/phizzyFilms';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

export function PhizzyFilmPage() {
  const { slug } = useParams();
  const film = getPhizzyFilm(slug);
  const videoRef = useRef<HTMLVideoElement>(null);

  useMarketingPageSeo({
    title: film ? `${film.title} · Phizzy · AI Web Company` : 'Phizzy · AI Web Company',
    description: film?.description ?? 'Phizzy physical AI agents for desks and buildings.',
    canonicalPath: film ? phizzyFilmPath(film.slug) : '/phizzy',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pinned = false;

    const play = () => {
      void video.play().catch(() => undefined);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const inView = entry.isIntersecting && entry.intersectionRatio >= 0.45;
        if (!inView) {
          pinned = false;
          video.pause();
          return;
        }
        if (pinned || !reduce.matches) play();
      },
      { threshold: [0, 0.45, 0.7, 1] },
    );

    const onTap = () => {
      pinned = true;
      play();
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      onTap();
    };

    observer.observe(video);
    video.addEventListener('click', onTap);
    video.addEventListener('keydown', onKey);

    return () => {
      observer.disconnect();
      video.removeEventListener('click', onTap);
      video.removeEventListener('keydown', onKey);
      video.pause();
    };
  }, [slug]);

  if (!film) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="landing-v2">
      <LandingNavV2 />
      <main className="phizzy-page">
        <section className="phizzy-page-hero" aria-label={film.title}>
          <h1 className="phizzy-page-title">{film.title}</h1>
          <video
            ref={videoRef}
            className={film.id === 'gen1' ? 'phizzy-page-video phizzy-page-video--gen1' : 'phizzy-page-video'}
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
        </section>
        <AiWifiRouterSection />
      </main>
    </div>
  );
}
