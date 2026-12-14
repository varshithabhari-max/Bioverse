import React, { useCallback, useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { LearningProgress, NavSection, OrganId } from './data/types';
import { HomeSection } from './components/HomeSection';
import { AnatomyExplorerSection } from './components/AnatomyExplorerSection';
import { OrganDetailView } from './components/OrganDetailView';
import { DiseasesExplorerSection } from './components/DiseasesExplorerSection';
import { BiomedicalDevicesSection } from './components/BiomedicalDevicesSection';
import { ArtificialOrgansSection } from './components/ArtificialOrgansSection';
import { QuizSection } from './components/QuizSection';
import { AboutSection } from './components/AboutSection';
import { SearchModal, SearchSelection } from './components/SearchModal';

const STORAGE_KEY = 'bioverse_learning_progress_v1';

const DEFAULT_PROGRESS: LearningProgress = {
  exploredOrgans: ['heart'],
  exploredAnatomyIds: ['heart'],
  exploredDiseases: [],
  exploredDevices: [],
  exploredArtificialOrgans: [],
  completedSections: [],
  bestQuizScore: null,
  lastQuizScore: null,
  challengeBestScore: null,
  totalQuestionsAttempted: 0,
};

const CORE_ORGAN_IDS: ReadonlySet<string> = new Set(['heart', 'brain', 'lungs', 'kidneys']);

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'anatomy', label: 'Human Anatomy' },
  { id: 'organs', label: 'Organ Systems' },
  { id: 'diseases', label: 'Diseases' },
  { id: 'devices', label: 'Biomedical Devices' },
  { id: 'artificial', label: 'Artificial Organs' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'about', label: 'About' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedOrgan, setSelectedOrgan] = useState<OrganId>('heart');
  const [selectedAnatomyOrganId, setSelectedAnatomyOrganId] = useState<string>('heart');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('heart-attack');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('pacemaker');
  const [selectedArtificialId, setSelectedArtificialId] = useState<string>('artificial-heart');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [progress, setProgress] = useState<LearningProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          exploredOrgans: Array.isArray(parsed.exploredOrgans)
            ? parsed.exploredOrgans
            : DEFAULT_PROGRESS.exploredOrgans,
          exploredAnatomyIds: Array.isArray(parsed.exploredAnatomyIds)
            ? parsed.exploredAnatomyIds
            : DEFAULT_PROGRESS.exploredAnatomyIds,
          exploredDiseases: Array.isArray(parsed.exploredDiseases)
            ? parsed.exploredDiseases
            : DEFAULT_PROGRESS.exploredDiseases,
          exploredDevices: Array.isArray(parsed.exploredDevices)
            ? parsed.exploredDevices
            : DEFAULT_PROGRESS.exploredDevices,
          exploredArtificialOrgans: Array.isArray(parsed.exploredArtificialOrgans)
            ? parsed.exploredArtificialOrgans
            : DEFAULT_PROGRESS.exploredArtificialOrgans,
          completedSections: Array.isArray(parsed.completedSections)
            ? parsed.completedSections
            : DEFAULT_PROGRESS.completedSections,
        };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  // Global search keyboard shortcut (/ or Ctrl/Cmd+K)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const markSectionVisited = useCallback((section: NavSection) => {
    if (section === 'home' || section === 'about') return;
    setProgress((prev) =>
      prev.completedSections.includes(section)
        ? prev
        : { ...prev, completedSections: [...prev.completedSections, section] }
    );
  }, []);

  const navigateTo = useCallback(
    (section: NavSection) => {
      setActiveSection(section);
      setMobileMenuOpen(false);
      markSectionVisited(section);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [markSectionVisited]
  );

  const handleSelectOrgan = useCallback(
    (organId: OrganId, targetSection?: NavSection) => {
      setSelectedOrgan(organId);
      setSelectedAnatomyOrganId(organId);
      setProgress((prev) => ({
        ...prev,
        exploredOrgans: prev.exploredOrgans.includes(organId)
          ? prev.exploredOrgans
          : [...prev.exploredOrgans, organId],
        exploredAnatomyIds: prev.exploredAnatomyIds.includes(organId)
          ? prev.exploredAnatomyIds
          : [...prev.exploredAnatomyIds, organId],
      }));
      if (targetSection) {
        navigateTo(targetSection);
      }
    },
    [navigateTo]
  );

  const handleSelectAnatomyOrgan = useCallback(
    (organId: string, navigate = false) => {
      setSelectedAnatomyOrganId(organId);
      if (CORE_ORGAN_IDS.has(organId)) {
        setSelectedOrgan(organId as OrganId);
      }
      setProgress((prev) => ({
        ...prev,
        exploredAnatomyIds: prev.exploredAnatomyIds.includes(organId)
          ? prev.exploredAnatomyIds
          : [...prev.exploredAnatomyIds, organId],
        exploredOrgans:
          CORE_ORGAN_IDS.has(organId) && !prev.exploredOrgans.includes(organId as OrganId)
            ? [...prev.exploredOrgans, organId as OrganId]
            : prev.exploredOrgans,
      }));
      if (navigate) navigateTo('anatomy');
    },
    [navigateTo]
  );

  const handleSelectDisease = useCallback(
    (diseaseId: string, navigate = false) => {
      setSelectedDiseaseId(diseaseId);
      setProgress((prev) =>
        prev.exploredDiseases.includes(diseaseId)
          ? prev
          : { ...prev, exploredDiseases: [...prev.exploredDiseases, diseaseId] }
      );
      if (navigate) navigateTo('diseases');
    },
    [navigateTo]
  );

  const handleSelectDevice = useCallback(
    (deviceId: string, navigate = false) => {
      setSelectedDeviceId(deviceId);
      setProgress((prev) =>
        prev.exploredDevices.includes(deviceId)
          ? prev
          : { ...prev, exploredDevices: [...prev.exploredDevices, deviceId] }
      );
      if (navigate) navigateTo('devices');
    },
    [navigateTo]
  );

  const handleSelectArtificial = useCallback(
    (artificialId: string, navigate = false) => {
      setSelectedArtificialId(artificialId);
      setProgress((prev) =>
        prev.exploredArtificialOrgans.includes(artificialId)
          ? prev
          : {
              ...prev,
              exploredArtificialOrgans: [...prev.exploredArtificialOrgans, artificialId],
            }
      );
      if (navigate) navigateTo('artificial');
    },
    [navigateTo]
  );

  const handleSearchResult = (sel: SearchSelection) => {
    if (sel.type === 'anatomy-organ') {
      handleSelectAnatomyOrgan(sel.id, true);
    } else if (sel.type === 'organ') {
      handleSelectOrgan(sel.id as OrganId, 'organs');
    } else if (sel.type === 'disease') {
      handleSelectDisease(sel.id, true);
    } else if (sel.type === 'device') {
      handleSelectDevice(sel.id, true);
    } else if (sel.type === 'artificial') {
      handleSelectArtificial(sel.id, true);
    }
  };

  const handleCompleteQuiz = (scorePct: number, totalQ: number) => {
    setProgress((prev) => ({
      ...prev,
      lastQuizScore: scorePct,
      bestQuizScore: prev.bestQuizScore === null ? scorePct : Math.max(prev.bestQuizScore, scorePct),
      totalQuestionsAttempted: prev.totalQuestionsAttempted + totalQ,
      completedSections: prev.completedSections.includes('quiz')
        ? prev.completedSections
        : [...prev.completedSections, 'quiz'],
    }));
  };

  const handleCompleteChallenge = (scorePct: number) => {
    setProgress((prev) => ({
      ...prev,
      challengeBestScore:
        prev.challengeBestScore === null ? scorePct : Math.max(prev.challengeBestScore, scorePct),
      completedSections: prev.completedSections.includes('quiz')
        ? prev.completedSections
        : [...prev.completedSections, 'quiz'],
    }));
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#060B16] text-slate-100">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#060B16]/95 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-Line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-xl font-bold tracking-tight text-white font-display whitespace-nowrap shrink-0 hover:text-cyan-300 transition-colors"
          >
            BioVerse
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 text-xs xl:text-sm font-medium text-slate-300"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    isActive
                      ? 'text-cyan-400 border-cyan-400'
                      : 'border-transparent hover:text-white hover:border-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Search Action (+ Mobile Drawer Toggle) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="px-3.5 py-2 rounded-lg bg-[#0B1325] hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span>Search</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg border border-slate-800 bg-[#0B1325] text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-slate-800 bg-[#0B1325] px-4 py-3 grid grid-cols-2 gap-2"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content Stage */}
      <main className="flex-1">
        {activeSection === 'home' && (
          <HomeSection
            progress={progress}
            onExploreAnatomy={() => navigateTo('anatomy')}
            onSelectOrgan={(organId) => handleSelectOrgan(organId, 'organs')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'anatomy' && (
          <AnatomyExplorerSection
            selectedOrganId={selectedAnatomyOrganId}
            onSelectOrgan={(organId) => handleSelectAnatomyOrgan(organId, false)}
            onOpenCoreOrganLab={(organId) => handleSelectOrgan(organId, 'organs')}
            onNavigateDisease={(diseaseId) => handleSelectDisease(diseaseId, true)}
            onNavigateDevice={(deviceId) => handleSelectDevice(deviceId, true)}
            onNavigateArtificial={(artificialId) => handleSelectArtificial(artificialId, true)}
          />
        )}

        {activeSection === 'organs' && (
          <OrganDetailView
            selectedOrgan={selectedOrgan}
            onSelectOrgan={(organId) => handleSelectOrgan(organId)}
            onNavigateDisease={(diseaseId) => handleSelectDisease(diseaseId, true)}
            onNavigateDevice={(deviceId) => handleSelectDevice(deviceId, true)}
            onNavigate3D={(organId) => handleSelectOrgan(organId, 'anatomy')}
          />
        )}

        {activeSection === 'diseases' && (
          <DiseasesExplorerSection
            selectedDiseaseId={selectedDiseaseId}
            onSelectDisease={(id) => handleSelectDisease(id, false)}
            onNavigateOrgan={(organId) => handleSelectOrgan(organId, 'organs')}
            onNavigateDevice={(deviceId) => handleSelectDevice(deviceId, true)}
          />
        )}

        {activeSection === 'devices' && (
          <BiomedicalDevicesSection
            selectedDeviceId={selectedDeviceId}
            onSelectDevice={(id) => handleSelectDevice(id, false)}
            onNavigateOrgan={(organId) => handleSelectOrgan(organId, 'organs')}
          />
        )}

        {activeSection === 'artificial' && (
          <ArtificialOrgansSection
            selectedArtificialId={selectedArtificialId}
            onSelectArtificial={(id) => handleSelectArtificial(id, false)}
          />
        )}

        {activeSection === 'quiz' && (
          <QuizSection
            bestScore={progress.bestQuizScore}
            challengeBestScore={progress.challengeBestScore}
            onCompleteQuiz={handleCompleteQuiz}
            onCompleteChallenge={handleCompleteChallenge}
          />
        )}

        {activeSection === 'about' && (
          <AboutSection progress={progress} onResetProgress={handleResetProgress} />
        )}
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-800/80 bg-[#060B16] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            BioVerse – Interactive Human Body Simulator · Engineering Biology Module 3
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => navigateTo('anatomy')} className="hover:text-white transition-colors">
              3D Anatomy
            </button>
            <button type="button" onClick={() => navigateTo('devices')} className="hover:text-white transition-colors">
              Devices
            </button>
            <button type="button" onClick={() => navigateTo('artificial')} className="hover:text-white transition-colors">
              Artificial Organs
            </button>
            <button type="button" onClick={() => navigateTo('quiz')} className="hover:text-white transition-colors">
              Quiz
            </button>
            <button type="button" onClick={() => navigateTo('about')} className="hover:text-white transition-colors">
              Progress
            </button>
          </div>
        </div>
      </footer>

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSearchResult}
      />
    </div>
  );
}
