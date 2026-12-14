import React, { useMemo, useState } from 'react';
import { BookOpen, Eye, EyeOff, RotateCcw, Search } from 'lucide-react';
import {
  ALL_ANATOMY_ORGANS,
  ANATOMY_ORGAN_MAP,
  getVisibleOrgansForSex,
  SYSTEMS_LIST,
  SYSTEMS_META,
} from '../data/completeAnatomyData';
import { OrganId, SexMode, SystemId } from '../data/types';
import { HumanBody3D } from './HumanBody3D';
import { OrganInfoPanel } from './OrganInfoPanel';
import { PhysiologyAnimationsLab } from './simulations/ExtendedPhysiologySimulations';

interface AnatomyExplorerSectionProps {
  selectedOrganId: string;
  onSelectOrgan: (organId: string) => void;
  onOpenCoreOrganLab: (organId: OrganId) => void;
  onNavigateDisease: (diseaseId: string) => void;
  onNavigateDevice: (deviceId: string) => void;
  onNavigateArtificial: (artificialId: string) => void;
}

export const AnatomyExplorerSection: React.FC<AnatomyExplorerSectionProps> = ({
  selectedOrganId,
  onSelectOrgan,
  onOpenCoreOrganLab,
  onNavigateDisease,
  onNavigateDevice,
  onNavigateArtificial,
}) => {
  const [activeSystem, setActiveSystem] = useState<SystemId>('all');
  const [sexMode, setSexMode] = useState<SexMode>('female');
  const [beginnerMode, setBeginnerMode] = useState(false);
  const [hiddenOrgans, setHiddenOrgans] = useState<Set<string>>(new Set());
  const [directoryQuery, setDirectoryQuery] = useState('');
  const [letterFilter, setLetterFilter] = useState<string>('ALL');

  const handleSystemChange = (sys: SystemId) => {
    setActiveSystem(sys);
    if (sys !== 'all') {
      const current = ANATOMY_ORGAN_MAP[selectedOrganId];
      if (!current || current.system !== sys || (current.sexSpecific && current.sexSpecific !== sexMode)) {
        const firstInSys = ALL_ANATOMY_ORGANS.find(
          (o) => o.system === sys && (!o.sexSpecific || o.sexSpecific === sexMode)
        );
        if (firstInSys) onSelectOrgan(firstInSys.id);
      }
    }
  };

  const handleSexChange = (nextSex: SexMode) => {
    setSexMode(nextSex);
    const current = ANATOMY_ORGAN_MAP[selectedOrganId];
    if (current?.sexSpecific && current.sexSpecific !== nextSex) {
      const fallback = ALL_ANATOMY_ORGANS.find(
        (o) => o.system === 'reproductive' && o.sexSpecific === nextSex
      );
      if (fallback) onSelectOrgan(fallback.id);
    }
  };

  const toggleHideOrgan = (id: string) => {
    setHiddenOrgans((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const visibleOrgansForSex = useMemo(() => getVisibleOrgansForSex(sexMode), [sexMode]);

  const sortedDirectory = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    return [...visibleOrgansForSex]
      .filter((o) => (activeSystem === 'all' ? true : o.system === activeSystem))
      .filter((o) => (letterFilter === 'ALL' ? true : o.name.toUpperCase().startsWith(letterFilter)))
      .filter((o) =>
        q
          ? o.name.toLowerCase().includes(q) ||
            SYSTEMS_META[o.system].name.toLowerCase().includes(q)
          : true
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [visibleOrgansForSex, activeSystem, letterFilter, directoryQuery]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    visibleOrgansForSex.forEach((o) => set.add(o.name.charAt(0).toUpperCase()));
    return Array.from(set).sort();
  }, [visibleOrgansForSex]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header + Male/Female & Beginner Mode Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <p className="text-xs font-mono-data text-cyan-400 tracking-wider uppercase">
            Complete Virtual Anatomy Laboratory · {visibleOrgansForSex.length} Structures
          </p>
          <h2 className="text-3xl font-bold text-white mt-1">
            Interactive 3D Human Body Explorer
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
            Filter by any of the 10 organ systems, switch Male/Female anatomy, click any organ in 3D or the A–Z directory, and inspect its structure and biomedical engineering applications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Male / Female Mode Switch */}
          <div className="flex items-center gap-1 p-1 bg-[#0B1325] border border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => handleSexChange('female')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                sexMode === 'female'
                  ? 'bg-purple-500 text-white font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Female Anatomy
            </button>
            <button
              type="button"
              onClick={() => handleSexChange('male')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                sexMode === 'male'
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Male Anatomy
            </button>
          </div>

          {hiddenOrgans.size > 0 && (
            <button
              type="button"
              onClick={() => setHiddenOrgans(new Set())}
              className="px-3 py-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-300 hover:bg-amber-500/20 flex items-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Show Hidden ({hiddenOrgans.size})</span>
            </button>
          )}
        </div>
      </div>

      {/* 11-Button Organ System Navigation Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-mono-data uppercase">Organ System Filter</span>
          {activeSystem !== 'all' && (
            <span className="text-slate-300">{SYSTEMS_META[activeSystem].summary}</span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0B1325] border border-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => handleSystemChange('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
              activeSystem === 'all'
                ? 'bg-cyan-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            All Organs
          </button>
          {SYSTEMS_LIST.map((sys) => {
            const isActive = activeSystem === sys.id;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => handleSystemChange(sys.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: isActive ? '#060B16' : sys.accentHex }}
                  aria-hidden="true"
                />
                <span>{sys.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Split Sandbox: 3D Stage (7 cols) + 9-Section Organ Info Panel (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <HumanBody3D
            selectedOrganId={selectedOrganId}
            onSelectOrgan={onSelectOrgan}
            activeSystem={activeSystem}
            sexMode={sexMode}
            hiddenOrgans={hiddenOrgans}
          />
        </div>

        <div className="lg:col-span-5">
          <OrganInfoPanel
            organId={selectedOrganId}
            beginnerMode={beginnerMode}
            onToggleBeginnerMode={() => setBeginnerMode((v) => !v)}
            isHidden={hiddenOrgans.has(selectedOrganId)}
            onToggleHideOrgan={toggleHideOrgan}
            onSelectOrgan={onSelectOrgan}
            onOpenCoreOrganLab={onOpenCoreOrganLab}
            onNavigateDisease={onNavigateDisease}
            onNavigateDevice={onNavigateDevice}
            onNavigateArtificial={onNavigateArtificial}
          />
        </div>
      </div>

      {/* Alphabetical Organ Directory & Show/Hide Visibility Manager */}
      <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Alphabetical Organ Directory (A–Z)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select any organ to highlight it in 3D, or toggle its eye icon to hide/show individual structures.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={directoryQuery}
              onChange={(e) => setDirectoryQuery(e.target.value)}
              placeholder="Filter organs or systems..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#060B16] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* A-Z Letter Strip */}
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setLetterFilter('ALL')}
            className={`px-2 py-1 text-[11px] font-mono-data rounded transition-colors ${
              letterFilter === 'ALL'
                ? 'bg-cyan-500 text-slate-950 font-semibold'
                : 'bg-[#060B16] text-slate-400 hover:text-white'
            }`}
          >
            ALL
          </button>
          {availableLetters.map((ltr) => (
            <button
              key={ltr}
              type="button"
              onClick={() => setLetterFilter(ltr)}
              className={`px-2 py-1 text-[11px] font-mono-data rounded transition-colors ${
                letterFilter === ltr
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'bg-[#060B16] text-slate-400 hover:text-white'
              }`}
            >
              {ltr}
            </button>
          ))}
        </div>

        {/* Organ Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
          {sortedDirectory.map((organ) => {
            const isSelected = organ.id === selectedOrganId;
            const isHidden = hiddenOrgans.has(organ.id);
            const sys = SYSTEMS_META[organ.system];

            return (
              <div
                key={organ.id}
                className={`rounded-lg border p-3 flex items-center justify-between gap-2 transition-colors ${
                  isSelected
                    ? 'bg-[#0F1B33] border-cyan-500/60'
                    : 'bg-[#060B16] border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectOrgan(organ.id)}
                  className="text-left min-w-0 flex-1"
                >
                  <div className="text-xs font-semibold text-white truncate">{organ.name}</div>
                  <div className="text-[11px] font-mono-data truncate mt-0.5" style={{ color: sys.accentHex }}>
                    {sys.name}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleHideOrgan(organ.id)}
                  title={isHidden ? `Show ${organ.name}` : `Hide ${organ.name}`}
                  aria-label={isHidden ? `Show ${organ.name}` : `Hide ${organ.name}`}
                  className={`p-1.5 rounded-md border transition-colors shrink-0 ${
                    isHidden
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                      : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            );
          })}
          {sortedDirectory.length === 0 && (
            <div className="col-span-full py-6 text-center text-xs text-slate-400">
              No organs match that filter.
            </div>
          )}
        </div>
      </div>

      {/* All 7 Interactive Physiological Animations Lab */}
      <PhysiologyAnimationsLab />
    </section>
  );
};
