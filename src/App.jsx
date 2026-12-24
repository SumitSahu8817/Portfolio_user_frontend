import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import TopStatusBar from './components/TopStatusBar';
import CommandPalette from './components/CommandPalette';
import SystemMapHero from './components/SystemMapHero';
import CaseStudyModules from './components/CaseStudyModules';
import CapabilityFilter from './components/CapabilityFilter';
import CredibilityStrip from './components/CredibilityStrip';
import InquiryWorkbench from './components/InquiryWorkbench';
import FloatingDock from './components/FloatingDock';
import { PROFILE } from './data/portfolioData';
import { endorseModule, fetchEndorsements, fetchMeta } from './utils/api';

export default function App() {
  const [apiStatus, setApiStatus] = useState('checking');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activePillar, setActivePillar] = useState('all');
  const [endorsements, setEndorsements] = useState({
    studymind: 24,
    judge: 31,
    chakraview: 19,
  });
  const [endorsedMap, setEndorsedMap] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('dev_os_endorsed') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    fetchMeta()
      .then(() => setApiStatus('ok'))
      .catch(() => setApiStatus('offline'));

    fetchEndorsements()
      .then((data) => {
        if (data?.counts) setEndorsements(data.counts);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(total > 0 ? (doc.scrollTop / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleEndorse = async (moduleId) => {
    try {
      const res = await endorseModule(moduleId);
      if (typeof res.count === 'number') {
        setEndorsements((prev) => ({ ...prev, [moduleId]: res.count }));
      }
      const nextMap = { ...endorsedMap, [moduleId]: true };
      setEndorsedMap(nextMap);
      localStorage.setItem('dev_os_endorsed', JSON.stringify(nextMap));
    } catch {
      // Optimistic local fallback if API is offline
      if (!endorsedMap[moduleId]) {
        setEndorsements((prev) => ({ ...prev, [moduleId]: (prev[moduleId] || 0) + 1 }));
        const nextMap = { ...endorsedMap, [moduleId]: true };
        setEndorsedMap(nextMap);
        localStorage.setItem('dev_os_endorsed', JSON.stringify(nextMap));
      }
    }
  };

  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    window.print();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090A0F] text-[#F8FAFC]">
        <TopStatusBar
          apiStatus={apiStatus}
          scrollProgress={scrollProgress}
          onOpenPalette={() => setPaletteOpen(true)}
          onDownloadResume={handleDownloadResume}
        />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onNavigate={handleNavigate}
          onDownloadResume={handleDownloadResume}
        />

        <main>
          <SystemMapHero activePillar={activePillar} />
          <CaseStudyModules
            activePillar={activePillar}
            endorsements={endorsements}
            endorsedMap={endorsedMap}
            onEndorse={handleEndorse}
          />
          <CapabilityFilter
            activePillar={activePillar}
            onChangePillar={setActivePillar}
          />
          <CredibilityStrip />
          <InquiryWorkbench />
        </main>

        <footer className="border-t border-[#F8FAFC]/12 bg-[#090A0F] pb-24 pt-6 no-print">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 font-mono-tech text-xs text-[#F8FAFC]/60 sm:flex-row sm:px-6">
            <span>
              {PROFILE.name} · {PROFILE.institution} · {PROFILE.domain}
            </span>
            <span>Press ⌘K / Ctrl+K for Command Palette</span>
          </div>
        </footer>

        <FloatingDock
          onNavigate={handleNavigate}
          onOpenPalette={() => setPaletteOpen(true)}
          onDownloadResume={handleDownloadResume}
        />
      </div>
    </MotionConfig>
  );
}
