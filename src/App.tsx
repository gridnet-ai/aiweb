import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CorpPublicSiteLayout } from '@/components/CorpPublicSiteLayout';
import { AboutPage } from '@/pages/AboutPage';
import { BlogIndexPage } from '@/pages/BlogIndexPage';
import { BlogPostPage } from '@/pages/BlogPostPage';
import { CareersPage } from '@/pages/CareersPage';
import { CheckoutCanceledPage, CheckoutSuccessPage } from '@/pages/CheckoutResultPages';
import { HomePage } from '@/pages/HomePage';
import { InvestorsPage } from '@/pages/InvestorsPage';
import { NewsIndexPage } from '@/pages/NewsIndexPage';
import { NewsPostPage } from '@/pages/NewsPostPage';
import { ResearchPage } from '@/pages/ResearchPage';
import { VisibilityReportPage } from '@/pages/VisibilityReportPage';
import { OverviewPage } from '@/pages/OverviewPage';
import { BrowserPitchDeckPage } from '@/pitchdeck/BrowserPitchDeckPage';
import { BusinessPitchDeckPage } from '@/pitchdeck/BusinessPitchDeckPage';
import { PitchDeckIndexPage } from '@/pitchdeck/PitchDeckIndexPage';
import { ProsperPitchDeckPage } from '@/pitchdeck/ProsperPitchDeckPage';
import { ExecutiveSummaryPage } from '@/pitchdeck/ExecutiveSummaryPage';
import { PressPage } from '@/pages/PressPage';
import { PricingPage } from '@/pages/PricingPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { SupportPage } from '@/pages/SupportPage';
import { TeamPage } from '@/pages/TeamPage';
import { TermsPage } from '@/pages/TermsPage';
import { WhitepaperPage } from '@/pages/WhitepaperPage';
import { PluginsPage } from '@/pages/PluginsPage';
import { AlbumPage } from '@/pages/AlbumPage';
import { AiwebOsScratchPage } from '@/pages/dev/AiwebOsScratchPage';
import { HomePageArchive } from '@/pages/archive/HomePageArchive';
import { HomePageV2 } from '@/pages/HomePageV2';
import { OsPage } from '@/pages/OsPage';
import { PluginPage } from '@/pages/PluginPage';
import { BrowserPage } from '@/pages/BrowserPage';
import { SearchPage } from '@/pages/SearchPage';
import { AiwebPageProductPage } from '@/pages/AiwebPageProductPage';
import { HitsPage } from '@/pages/HitsPage';
import { AiWhPage } from '@/pages/AiWhPage';
import { AiNetworkPage } from '@/pages/AiNetworkPage';
import { AiWifiProductPage } from '@/pages/AiWifiProductPage';
import { CoveragePage } from '@/pages/CoveragePage';
import { PhizzyFilmPage } from '@/pages/PhizzyFilmPage';
import { AiwaPage } from '@/pages/AiwaPage';
import { HarnessPage } from '@/pages/HarnessPage';
import { GeekdomPage } from '@/pages/GeekdomPage';
import { PhoneAndroidPage } from '@/pages/PhoneAndroidPage';
import { PhoneIosPage } from '@/pages/PhoneIosPage';
import { PhonePage } from '@/pages/PhonePage';
import WifiPortalPage from '@/pages/WifiPortalPage';
import { AIWIFI_PATH, isAiWifiHost } from '@/lib/corpSiteRoutes';

export default function App() {
  const { pathname } = useLocation();
  if (isAiWifiHost()) {
    return (
      <Routes>
        <Route path="/logout" element={<WifiPortalPage initialMode="logout" />} />
        <Route path="/signout" element={<WifiPortalPage initialMode="logout" />} />
        <Route path="/aiwifi/logout" element={<WifiPortalPage initialMode="logout" />} />
        <Route path="/aiwifi/signout" element={<WifiPortalPage initialMode="logout" />} />
        <Route path="/" element={<WifiPortalPage initialMode="login" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }
  if (pathname === AIWIFI_PATH || pathname.startsWith(`${AIWIFI_PATH}/`)) {
    return (
      <Routes>
        <Route path={AIWIFI_PATH} element={<WifiPortalPage initialMode="login" />} />
        <Route path={`${AIWIFI_PATH}/logout`} element={<WifiPortalPage initialMode="logout" />} />
        <Route path={`${AIWIFI_PATH}/signout`} element={<WifiPortalPage initialMode="logout" />} />
        <Route path={`${AIWIFI_PATH}/*`} element={<Navigate to={AIWIFI_PATH} replace />} />
      </Routes>
    );
  }
  if (pathname.startsWith('/dev/aiweb-os')) {
    return <AiwebOsScratchPage />;
  }
  if (pathname.startsWith('/plugins')) {
    return <PluginsPage />;
  }
  if (pathname === '/moa' || pathname === '/albums') {
    return <Navigate to="/album" replace />;
  }
  if (pathname.startsWith('/album')) {
    return <AlbumPage />;
  }
  if (pathname.startsWith('/pitchdeck')) {
    return (
      <Routes>
        <Route path="/pitchdeck" element={<PitchDeckIndexPage />} />
        <Route path="/pitchdeck/business" element={<BusinessPitchDeckPage />} />
        <Route path="/pitchdeck/browser" element={<BrowserPitchDeckPage />} />
        <Route path="/pitchdeck/health" element={<ProsperPitchDeckPage />} />
        <Route path="/pitchdeck/*" element={<Navigate to="/pitchdeck" replace />} />
      </Routes>
    );
  }
  if (pathname.startsWith('/executivesummary')) {
    return <ExecutiveSummaryPage />;
  }
  if (pathname.startsWith('/whitepaper')) {
    return <WhitepaperPage />;
  }

  return (
    <CorpPublicSiteLayout>
      <Routes>
        <Route path="/" element={<HomePageV2 />} />
        <Route path="/archive" element={<HomePageArchive />} />
        <Route path="/os" element={<OsPage />} />
        <Route path="/plugin" element={<PluginPage />} />
        <Route path="/browser" element={<BrowserPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/page" element={<AiwebPageProductPage />} />
        <Route path="/hits" element={<HitsPage />} />
        <Route path="/aiwh" element={<AiWhPage />} />
        <Route path="/aiweb" element={<AiNetworkPage />} />
        <Route path="/coverage" element={<CoveragePage />} />
        <Route path="/ai-wifi" element={<AiWifiProductPage />} />
        <Route path="/phizzy/:slug" element={<PhizzyFilmPage />} />
        <Route path="/aiwa" element={<AiwaPage />} />
        <Route path="/harness" element={<HarnessPage />} />
        <Route path="/geekdom" element={<GeekdomPage />} />
        <Route path="/phone" element={<PhonePage />} />
        <Route path="/phone/ios" element={<PhoneIosPage />} />
        <Route path="/phone/android" element={<PhoneAndroidPage />} />
        <Route path="/classic" element={<HomePage />} />
        <Route path="/v2" element={<Navigate to="/" replace />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/leadership" element={<TeamPage />} />
        <Route path="/team" element={<Navigate to="/leadership" replace />} />
        <Route path="/press" element={<PressPage />} />
        <Route path="/investors" element={<InvestorsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/news" element={<NewsIndexPage />} />
        <Route path="/news/:slug" element={<NewsPostPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/research/sa-texas-ai-visibility-report" element={<VisibilityReportPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
        <Route path="/checkout/canceled" element={<CheckoutCanceledPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CorpPublicSiteLayout>
  );
}
