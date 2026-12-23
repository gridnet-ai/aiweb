import { useEffect, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Volume2, VolumeX } from 'lucide-react';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { AiWifiRouterSection } from '@/components/corp/AiWifiRouterSection';
import { PhizzyManufacturingSection } from '@/components/corp/PhizzyManufacturingSection';
import { PhizzyWaitlistSection } from '@/components/corp/PhizzyWaitlist';
import { getPhizzyFilm, phizzyFilmPath } from '@/lib/phizzyFilms';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/styles/phizzyManufacturing.css';

export function PhizzyFilmPage() {
  const { slug } = useParams();
  const film = getPhizzyFilm(slug);
  const videoRef = useRef<HTMLVideoElement>(null);
  const soundOnRef = useRef(false);
  const [soundOn, setSoundOn] = useState(false);

  soundOnRef.current = soundOn;

  useMarketingPageSeo({
    title: film ? `${film.pageTitle} · AI Web Company` : 'Phizzy · AI Web Company',
    description: film?.description ?? 'Physical AI agents for desks, buildings, and industry sites.',
    canonicalPath: film ? phizzyFilmPath(film.slug) : '/phizzy',
    keywords: film?.keywords,
    image: film?.poster,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    soundOnRef.current = false;
    setSoundOn(false);
  }, [slug]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pinned = false;
    let playToken = 0;

    const play = (withSound = false) => {
      const token = ++playToken;
      if (withSound) {
        soundOnRef.current = true;
        setSoundOn(true);
      }
      video.muted = !soundOnRef.current;
      video.volume = 1;
      void video.play().then(() => {
        if (token !== playToken) video.pause();
      }).catch(() => undefined);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const inView = entry.isIntersecting && entry.intersectionRatio >= 0.45;
        if (!inView) {
          pinned = false;
          playToken += 1;
          video.pause();
          return;
        }
        if (pinned || !reduce.matches) play();
      },
      { threshold: [0, 0.45, 0.7, 1] },
    );

    const onTap = () => {
      pinned = true;
      play(true);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      onTap();
    };

    video.muted = true;
    video.volume = 1;
    if (film && !video.currentSrc.endsWith(film.src)) {
      video.load();
    }
    observer.observe(video);
    video.addEventListener('click', onTap);
    video.addEventListener('keydown', onKey);

    return () => {
      playToken += 1;
      observer.disconnect();
      video.removeEventListener('click', onTap);
      video.removeEventListener('keydown', onKey);
      video.pause();
    };
  }, [film, slug]);

  if (!film) {
    return <Navigate to="/" replace />;
  }

  if (slug && slug !== film.slug) {
    return <Navigate to={phizzyFilmPath(film.slug)} replace />;
  }

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (soundOn) {
      soundOnRef.current = false;
      setSoundOn(false);
      video.muted = true;
      return;
    }
    soundOnRef.current = true;
    setSoundOn(true);
    video.muted = false;
    video.volume = 1;
    void video.play().catch(() => undefined);
  };

  const isManufacturing = film.id === 'factory-campus';

  return (
    <div className="landing-v2">
      <LandingNavV2 />
      <main className="phizzy-page">
        <section className="phizzy-page-hero" aria-label={film.pageTitle}>
          <h1 className="phizzy-page-title">{film.pageTitle}</h1>
          <div className="phizzy-page-stage">
            <video
              key={film.src}
              ref={videoRef}
              className={film.id === 'gen1' ? 'phizzy-page-video phizzy-page-video--gen1' : 'phizzy-page-video'}
              muted={!soundOn}
              loop
              playsInline
              preload="metadata"
              poster={film.poster}
              tabIndex={0}
              aria-label={`${film.label} Tap to play with sound.`}
            >
              <source src={film.src} type="video/mp4" />
            </video>
            <button
              type="button"
              className="lv2p-phizzy-sound"
              aria-pressed={soundOn}
              aria-label={soundOn ? `Mute ${film.pageTitle}` : `Play ${film.pageTitle} with sound`}
              onClick={toggleSound}
            >
              {soundOn ? <Volume2 size={18} strokeWidth={2.25} aria-hidden /> : <VolumeX size={18} strokeWidth={2.25} aria-hidden />}
            </button>
          </div>
        </section>
        {isManufacturing ? (
          <PhizzyManufacturingSection />
        ) : (
          <>
            <PhizzyWaitlistSection
              source={`phizzy-page-${film.slug}`}
              lede={
                film.id === 'gen1'
                  ? 'Be first in line for Phizzy Gen1. Leave your email and we’ll welcome you to the list.'
                  : `Join the Phizzy waitlist for ${film.title}. Leave your email and we’ll welcome you to the list.`
              }
            />
            <AiWifiRouterSection />
          </>
        )}
      </main>
    </div>
  );
}
