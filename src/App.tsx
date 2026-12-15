'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageView } from './types';
import { pathToView, viewToPath } from './utils/router';
import { hashToView } from './utils/navigation';
import { enableSoftWheelScroll } from './utils/softWheelScroll';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { FloatingActions } from './components/FloatingActions';
import { HomeView } from './views/HomeView';

import { AboutView } from './views/AboutView';
import { LeaderView } from './views/LeaderView';
import { InvestorView } from './views/InvestorView';
import { PrivacyPolicyView } from './views/PrivacyPolicyView';
import { AccreditationsView } from './views/AccreditationsView';
import { RealEstateSectorView } from './views/RealEstateSectorView';
import { DivisionDetailView } from './views/DivisionDetailView';
import { ProjectDetailView } from './views/ProjectDetailView';
import { MediaView } from './views/MediaView';
import { SustainabilityView } from './views/SustainabilityView';
import { ContactView } from './views/ContactView';

export default function App({ currentView }: { currentView: PageView }) {
  const router = useRouter();

  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadModalType, setLeadModalType] = useState<'callback' | 'brochure'>('callback');
  const [selectedBrochureProject, setSelectedBrochureProject] = useState<string | undefined>();

  useEffect(() => {
    if (!leadModalOpen) return enableSoftWheelScroll();
  }, [currentView, leadModalOpen]);

  // Ensure Light Mode across entire app and clear any cached dark theme
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.classList.remove('dark');
      localStorage.removeItem('aasceend_theme');
    }
  }, []);


  useEffect(() => {
    function redirectLegacyLocation() {
      const { pathname, hash, search } = window.location;
      const pathnameView = viewToPath(pathToView(pathname));
      const legacyView = pathnameView === '/' && hash && !hash.startsWith('#/') ? hashToView(hash) : null;
      const expectedPath = legacyView
        ? viewToPath(pathToView(viewToPath(legacyView)))
        : viewToPath(pathToView(pathname, hash));
      const normalizedPath = pathname.replace(/\/$/, '') || '/';
      const isLegacyHash = hash.startsWith('#/') || (pathnameView !== expectedPath && normalizedPath === '/');

      if (isLegacyHash || normalizedPath !== expectedPath) {
        router.replace(expectedPath + search + (isLegacyHash ? '' : hash));
      }
    }

    redirectLegacyLocation();
    window.addEventListener('hashchange', redirectLegacyLocation);
    return () => window.removeEventListener('hashchange', redirectLegacyLocation);
  }, [router, currentView]);

  const handleNavigate = (view: PageView) => {
    const nextPath = viewToPath(view);
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
    if (currentPath !== nextPath || window.location.hash) {
      router.push(nextPath);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleOpenCallback = () => {
    setLeadModalType('callback');
    setSelectedBrochureProject(undefined);
    setLeadModalOpen(true);
  };

  const handleOpenBrochure = (projectName: string) => {
    setLeadModalType('brochure');
    setSelectedBrochureProject(projectName);
    setLeadModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 font-sans selection:bg-green-600 selection:text-white transition-colors duration-300">
      
      {/* Top Global Navigation */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onRequestCall={handleOpenCallback}
      />

      <main className="flex-1">
        <div key={viewToPath(currentView)}>
          {currentView.type === 'home' && (
            <HomeView
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'about' && (
            <AboutView
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'leader' && (
            <LeaderView
              leaderId={currentView.leaderId}
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'investor' && (
            <InvestorView
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'privacy' && (
            <PrivacyPolicyView
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'accreditations' && (
            <AccreditationsView
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'sector' && (
            <RealEstateSectorView
              sectorId={currentView.sectorId}
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'division' && (
            <DivisionDetailView
              divisionId={currentView.divisionId}
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'project' && (
            <ProjectDetailView
              projectId={currentView.projectId}
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
              onDownloadBrochure={handleOpenBrochure}
            />
          )}

          {currentView.type === 'media' && (
            <MediaView
              initialTab={currentView.tab}
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'sustainability' && (
            <SustainabilityView
              initialTab={currentView.tab}
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}

          {currentView.type === 'contact' && (
            <ContactView
              onNavigate={handleNavigate}
              onRequestCall={handleOpenCallback}
            />
          )}
        </div>
      </main>

      {/* Global Corporate Footer */}
      <Footer
        onNavigate={handleNavigate}
        onRequestCall={handleOpenCallback}
      />

      {/* Lead Modal (Callback or Brochure) */}
      <LeadModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        type={leadModalType}
        defaultProject={selectedBrochureProject}
      />

      {/* Persistent Floating Controls (WhatsApp, Call, BackToTop) */}
      <FloatingActions onRequestCall={handleOpenCallback} />

    </div>
  );
}
