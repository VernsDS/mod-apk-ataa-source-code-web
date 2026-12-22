import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { GyroscopeCursor } from './components/GyroscopeCursor';
import { Header } from './components/Header';
import { RedirectModal } from './components/RedirectModal';
import { getModBySlug, type ModRelease } from './data/mods';
import { CatalogPage } from './pages/CatalogPage';
import { DmcaPage } from './pages/DmcaPage';
import { InstallGuidePage } from './pages/InstallGuidePage';
import { ModDetailPage } from './pages/ModDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RequestPage } from './pages/RequestPage';
import { TermsPage } from './pages/TermsPage';

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  return rawPath.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [downloadTarget, setDownloadTarget] = useState<ModRelease | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const clean = normalizePath(nextPath);
    if (clean !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', clean);
    }
    setCurrentPath(clean);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleCloseModal = useCallback(() => {
    setDownloadTarget(null);
  }, []);

  let matchedMod: ModRelease | undefined;
  let pageNode: React.ReactNode;

  if (currentPath === '/') {
    pageNode = <CatalogPage onNavigate={navigate} />;
  } else if (currentPath.startsWith('/mod/')) {
    const slug = currentPath.slice('/mod/'.length);
    matchedMod = getModBySlug(slug);
    if (matchedMod) {
      pageNode = (
        <ModDetailPage
          mod={matchedMod}
          onNavigate={navigate}
          onRequestDownload={setDownloadTarget}
        />
      );
    } else {
      pageNode = <NotFoundPage missingPath={currentPath} onNavigate={navigate} />;
    }
  } else if (currentPath === '/request') {
    pageNode = <RequestPage />;
  } else if (currentPath === '/cara-install') {
    pageNode = <InstallGuidePage onNavigate={navigate} />;
  } else if (currentPath === '/syarat-ketentuan') {
    pageNode = <TermsPage onNavigate={navigate} />;
  } else if (currentPath === '/dmca') {
    pageNode = <DmcaPage />;
  } else {
    pageNode = <NotFoundPage missingPath={currentPath} onNavigate={navigate} />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#090908] text-[#F2F0E8]">
        <Header currentPath={currentPath} onNavigate={navigate} />
        {pageNode}
        <Footer onNavigate={navigate} hasStickyBar={Boolean(matchedMod)} />
        <RedirectModal mod={downloadTarget} onClose={handleCloseModal} />
        <GyroscopeCursor />
      </div>
    </MotionConfig>
  );
}
