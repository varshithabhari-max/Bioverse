import React, { useState } from 'react';
import { Activity, ArrowRight, Brain, Cpu, FlaskConical, Heart, ShieldAlert, Wind } from 'lucide-react';
import { ORGAN_LIST } from '../data/organsData';
import { ALL_ANATOMY_ORGANS, SYSTEMS_LIST } from '../data/completeAnatomyData';
import { LearningProgress, NavSection, OrganId } from '../data/types';
import { DEVICES_DATA } from '../data/devicesData';
import { ARTIFICIAL_ORGANS_DATA } from '../data/artificialOrgansData';
import { DISEASES_DATA } from '../data/diseasesData';

interface HomeSectionProps {
  progress: LearningProgress;
  onExploreAnatomy: () => void;
  onSelectOrgan: (organId: OrganId) => void;
  onNavigate: (section: NavSection) => void;
}

const ORGAN_ICON_MAP: Record<OrganId, React.ReactNode> = {
  heart: <Heart className="w-5 h-5 text-rose-400" />,
  brain: <Brain className="w-5 h-5 text-violet-400" />,
  lungs: <Wind className="w-5 h-5 text-cyan-400" />,
  kidneys: <Activity className="w-5 h-5 text-teal-400" />,
};

export const HomeSection: React.FC<HomeSectionProps> = ({
  progress,
  onExploreAnatomy,
  onSelectOrgan,
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const totalTopics =
    ALL_ANATOMY_ORGANS.length +
    DISEASES_DATA.length +
    DEVICES_DATA.length +
    ARTIFICIAL_ORGANS_DATA.length;
  const exploredTopics =
    progress.exploredAnatomyIds.length +
    progress.exploredDiseases.length +
    progress.exploredDevices.length +
    progress.exploredArtificialOrgans.length;

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Text Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono-data text-cyan-400 tracking-wider uppercase">
                Engineering Biology · Module 3 Virtual Laboratory
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-[1.1] tracking-tight">
                BioVerse – Interactive Human Body Simulator
              </h1>
              <p className="text-lg sm:text-xl text-cyan-300 font-medium">
                Explore the Human Body. Discover the Future of Medicine.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Inspect all 10 human organ systems and {ALL_ANATOMY_ORGANS.length} anatomical structures in 3D (Male & Female), run 7 physiological animations, study diseases, and examine biomedical devices and artificial organs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreAnatomy}
                className="px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Explore Human Body</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="px-5 py-3 rounded-lg border border-slate-700 bg-[#0B1325] hover:bg-slate-800 text-slate-200 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Quizzes & 3D Challenge
              </button>
            </div>

            {/* Clean Typographic Metadata */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-2">
              <span>10 Organ Systems</span>
              <span aria-hidden="true">·</span>
              <span>{ALL_ANATOMY_ORGANS.length} 3D Structures</span>
              <span aria-hidden="true">·</span>
              <span>7 Physiological Animations</span>
              <span aria-hidden="true">·</span>
              <span>10 Biomedical Devices</span>
            </div>
          </div>

          {/* Right Anatomical Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] lg:min-h-[420px] rounded-xl border border-slate-800 bg-[#0B1325] overflow-hidden">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_anatomy_lab_1796306087984.jpg"
                  alt="BioVerse 3D anatomical visualization of human organ systems"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0F1B33] to-[#060B16]">
                  <Activity className="w-14 h-14 text-cyan-400 mb-3" />
                  <p className="text-base font-semibold text-white">Interactive Human Anatomy Stage</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060B16]/90 via-[#060B16]/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono-data text-cyan-400">COMPLETE 3D ANATOMY LAB</div>
                  <div className="text-sm font-semibold text-white">
                    Dissect 10 organ systems with Male/Female, X-Ray & Exploded modes
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onExploreAnatomy}
                  className="px-3.5 py-2 rounded-lg bg-[#0B1325]/95 border border-cyan-500/40 text-xs font-semibold text-cyan-300 hover:text-white hover:bg-cyan-500/20 transition-colors whitespace-nowrap shrink-0"
                >
                  Open 3D Model
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Learning Progress & Quick Stats Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400">Topics Explored</div>
            <div className="text-2xl font-bold font-mono-data text-white mt-1">
              {exploredTopics}
              <span className="text-sm text-slate-500 font-normal"> / {totalTopics}</span>
            </div>
          </div>
          <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400">3D Organs Inspected</div>
            <div className="text-2xl font-bold font-mono-data text-white mt-1">
              {progress.exploredAnatomyIds.length}
              <span className="text-sm text-slate-500 font-normal"> / {ALL_ANATOMY_ORGANS.length}</span>
            </div>
          </div>
          <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400">Best Quiz / 3D Challenge</div>
            <div className="text-2xl font-bold font-mono-data text-cyan-400 mt-1">
              {progress.bestQuizScore !== null ? `${progress.bestQuizScore}%` : '--'}
              <span className="text-sm text-teal-400 font-normal">
                {' '}
                / {progress.challengeBestScore !== null ? `${progress.challengeBestScore}%` : '--'}
              </span>
            </div>
          </div>
          <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs text-slate-400">Bio-Design Focus</div>
              <div className="text-sm font-semibold text-white mt-1">Module 3 Ready</div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-xs font-medium text-cyan-400 hover:text-cyan-300 whitespace-nowrap shrink-0"
            >
              View Progress
            </button>
          </div>
        </div>
      </section>

      {/* Four Featured Organ Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono-data text-cyan-400 uppercase tracking-wider">
              Core Physiological Systems
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Featured Human Organs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('organs')}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Open Organ Systems Lab</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ORGAN_LIST.map((organ) => (
            <button
              key={organ.id}
              type="button"
              onClick={() => onSelectOrgan(organ.id)}
              className="text-left bg-[#0B1325] hover:bg-[#0F1B33] border border-slate-800 hover:border-cyan-500/50 rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#060B16] border border-slate-800 flex items-center justify-center">
                    {ORGAN_ICON_MAP[organ.id]}
                  </div>
                  <span className="text-[11px] font-mono-data text-slate-400">
                    {organ.metrics[0].value} {organ.metrics[0].unit}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {organ.name}
                </h3>
                <div className="text-xs font-mono-data text-teal-400 mt-0.5">{organ.system}</div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-3">
                  {organ.tagline}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-medium text-cyan-400">
                <span>Explore Structure & Simulation</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Complete 10 Organ Systems Overview Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono-data text-teal-400 uppercase tracking-wider">
              Full-Body Coverage
            </p>
            <h2 className="text-2xl font-bold text-white mt-1">
              All 10 Anatomical Systems in 3D
            </h2>
          </div>
          <button
            type="button"
            onClick={onExploreAnatomy}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Launch Full 3D Explorer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {SYSTEMS_LIST.map((sys) => (
            <button
              key={sys.id}
              type="button"
              onClick={onExploreAnatomy}
              className="text-left bg-[#0B1325] hover:bg-[#0F1B33] border border-slate-800 hover:border-slate-600 rounded-xl p-4 transition-colors space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: sys.accentHex }}
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-white">{sys.shortName}</span>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{sys.summary}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Module Pillars: Diseases, Devices, Artificial Organs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <button
            type="button"
            onClick={() => onNavigate('diseases')}
            className="text-left bg-[#0B1325] hover:bg-[#0F1B33] border border-slate-800 hover:border-amber-500/40 rounded-xl p-6 transition-colors group"
          >
            <ShieldAlert className="w-6 h-6 text-amber-400 mb-3" />
            <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
              Disease Explorer
            </h3>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Study 12 major cardiovascular, neurological, respiratory, and renal conditions alongside prevention awareness.
            </p>
            <div className="mt-4 text-xs font-semibold text-amber-400 flex items-center gap-1.5">
              <span>Inspect Diseases</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('devices')}
            className="text-left bg-[#0B1325] hover:bg-[#0F1B33] border border-slate-800 hover:border-cyan-500/40 rounded-xl p-6 transition-colors group"
          >
            <Cpu className="w-6 h-6 text-cyan-400 mb-3" />
            <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
              Biomedical Technologies
            </h3>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Examine pacemakers, dialysis machines, ventilators, cochlear implants, prosthetics, and DBS with schematics.
            </p>
            <div className="mt-4 text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
              <span>Explore Devices</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('artificial')}
            className="text-left bg-[#0B1325] hover:bg-[#0F1B33] border border-slate-800 hover:border-teal-500/40 rounded-xl p-6 transition-colors group"
          >
            <FlaskConical className="w-6 h-6 text-teal-400 mb-3" />
            <h3 className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors">
              Artificial Organs
            </h3>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Compare natural organs with synthetic & bio-engineered replacements across heart, kidney, lungs, pancreas, and skin.
            </p>
            <div className="mt-4 text-xs font-semibold text-teal-400 flex items-center gap-1.5">
              <span>Compare Bio-Designs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
