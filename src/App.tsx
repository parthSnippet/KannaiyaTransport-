/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_SEO_CONFIG,
  loadSeoConfig,
  resetSeoOverrides,
  RoutePath,
  saveSeoOverrides,
  SeoConfigMap,
} from './config/seoConfig';
import { SeoHead } from './components/SeoHead';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { FleetPage } from './pages/FleetPage';
import { BranchesPage } from './pages/BranchesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { SeoManagerPage } from './pages/SeoManagerPage';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/services',
  '/fleet',
  '/branches',
  '/about',
  '/contact',
  '/seo-manager',
];

function resolvePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return (VALID_PATHS.includes(clean as RoutePath) ? clean : '/') as RoutePath;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? resolvePath(window.location.pathname) : '/'
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [seoConfig, setSeoConfig] = useState<SeoConfigMap>(() => loadSeoConfig());

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(resolvePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((path: RoutePath, serviceId?: string) => {
    setPreselectedService(serviceId);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUpdateSeoConfig = useCallback((next: SeoConfigMap) => {
    setSeoConfig(next);
    saveSeoOverrides(next);
  }, []);

  const handleResetSeoConfig = useCallback(() => {
    resetSeoOverrides();
    setSeoConfig(DEFAULT_SEO_CONFIG);
  }, []);

  const activeSeo = seoConfig[currentPath] || seoConfig['/'];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F2D4A]">
      <SeoHead seo={activeSeo} currentPath={currentPath} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0F2D4A] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentPath === '/' && <HomePage seo={activeSeo} onNavigate={handleNavigate} />}
        {currentPath === '/services' && (
          <ServicesPage seo={activeSeo} onNavigate={handleNavigate} />
        )}
        {currentPath === '/fleet' && <FleetPage seo={activeSeo} onNavigate={handleNavigate} />}
        {currentPath === '/branches' && (
          <BranchesPage seo={activeSeo} onNavigate={handleNavigate} />
        )}
        {currentPath === '/about' && <AboutPage seo={activeSeo} onNavigate={handleNavigate} />}
        {currentPath === '/contact' && (
          <ContactPage seo={activeSeo} preselectedService={preselectedService} />
        )}
        {currentPath === '/seo-manager' && (
          <SeoManagerPage
            seo={activeSeo}
            seoConfig={seoConfig}
            onUpdateConfig={handleUpdateSeoConfig}
            onResetConfig={handleResetSeoConfig}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
