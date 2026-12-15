import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AIWA_PATH,
  AIWEB_NETWORK_PATH,
  AIWH_PATH,
  APP_PATH,
  BROWSER_PATH,
  GEEKDOM_PATH,
  HARNESS_PATH,
  HITS_PATH,
  HOME_PATH,
  PAGE_PATH,
  PHONE_PATH,
  PLUGIN_PATH,
  SEARCH_PATH,
} from '@/lib/corpSiteRoutes';
import { BrowserLaunchWaitlistProvider } from '@/components/corp/BrowserLaunchWaitlist';
import { CorpSiteFooter } from '@/components/corp/CorpSiteFooter';
import { applyLandingTheme, useLandingTheme } from '@/hooks/useLandingTheme';
import '@/styles/marketing.css';
import '@/styles/welcome.css';
import '@/styles/index.css';

interface CorpPublicSiteLayoutProps {
  children: ReactNode;
}

export function CorpPublicSiteLayout({ children }: CorpPublicSiteLayoutProps) {
  const { pathname } = useLocation();
  const { theme, isDark } = useLandingTheme();
  const isClassicHome = pathname === '/classic';
  const isAppDoor = pathname === APP_PATH;
  const isAlwaysDark = pathname === AIWA_PATH;
  const isThemeableHome =
    pathname === HOME_PATH ||
    pathname === PHONE_PATH ||
    pathname === PLUGIN_PATH ||
    pathname === BROWSER_PATH ||
    pathname === SEARCH_PATH ||
    pathname === PAGE_PATH ||
    pathname === HITS_PATH ||
    pathname === AIWH_PATH ||
    pathname === AIWEB_NETWORK_PATH ||
    pathname === HARNESS_PATH ||
    pathname === GEEKDOM_PATH;
  const isDarkHome = isAlwaysDark || (isThemeableHome ? isDark : false);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    if (isAlwaysDark) {
      document.documentElement.dataset.landingTheme = 'dark';
      document.documentElement.style.colorScheme = 'dark';
      document.querySelectorAll('.landing-v2').forEach((el) => {
        el.classList.add('landing-v2--dark');
      });
      return;
    }
    if (isThemeableHome) {
      applyLandingTheme(theme);
      return;
    }
    document.documentElement.style.colorScheme = 'light';
    delete document.documentElement.dataset.landingTheme;
  }, [isAlwaysDark, isThemeableHome, theme]);

  return (
    <BrowserLaunchWaitlistProvider>
      <div
        className={[
          'marketing-site flex flex-col font-marketing text-marketing-ink',
          isAppDoor ? 'h-dvh overflow-hidden' : 'min-h-screen',
          isClassicHome
            ? 'bg-[var(--pwa-stage-bg,#eceae6)]'
            : isDarkHome || isAppDoor
              ? 'bg-black'
              : 'bg-white',
        ].join(' ')}
      >
        <main
          className={`flex min-w-0 flex-1 flex-col${isAppDoor ? ' min-h-0 overflow-hidden' : ' overflow-x-clip'}`}
        >
          {children}
        </main>
        {isAppDoor ? null : <CorpSiteFooter dark={isDarkHome} />}
      </div>
    </BrowserLaunchWaitlistProvider>
  );
}
