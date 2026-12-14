import React from 'react';
import { BookOpen, CheckCircle2, Cpu, GraduationCap, RotateCcw } from 'lucide-react';
import { LearningProgress } from '../data/types';
import { ALL_ANATOMY_ORGANS } from '../data/completeAnatomyData';
import { DISEASES_DATA } from '../data/diseasesData';
import { DEVICES_DATA } from '../data/devicesData';
import { ARTIFICIAL_ORGANS_DATA } from '../data/artificialOrgansData';

interface AboutSectionProps {
  progress: LearningProgress;
  onResetProgress: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ progress, onResetProgress }) => {
  const totalTopics =
    ALL_ANATOMY_ORGANS.length +
    DISEASES_DATA.length +
    DEVICES_DATA.length +
    ARTIFICIAL_ORGANS_DATA.length;

  const exploredCount =
    progress.exploredAnatomyIds.length +
    progress.exploredDiseases.length +
    progress.exploredDevices.length +
    progress.exploredArtificialOrgans.length;

  const progressPct = Math.min(100, Math.round((exploredCount / totalTopics) * 100));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-slate-800/80 pb-6">
        <p className="text-xs font-mono-data text-cyan-400 tracking-wider uppercase">
          Engineering Biology · Module 3 Curriculum
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
          About BioVerse & Learning Progress
        </h2>
        <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl">
          BioVerse – Interactive Human Body Simulator is an Engineering Biology virtual laboratory connecting all 10 human organ systems and 73 anatomical structures with modern biomedical devices and next-generation artificial organs.
        </p>
      </div>

      {/* Live Learning Progress Card */}
      <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Your Saved Learning Progress</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Automatically saved locally in your browser across study sessions.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetProgress}
            className="px-3.5 py-2 rounded-lg border border-slate-700 bg-[#060B16] hover:bg-slate-900 text-xs font-medium text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>

        {/* Overall Topic Coverage Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300">Overall Anatomy & Bio-Design Topics Explored</span>
            <span className="font-mono-data text-cyan-400">
              {exploredCount} / {totalTopics} topics ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Breakdown Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
            <div className="text-xs text-slate-400">3D Organs Studied</div>
            <div className="text-2xl font-bold font-mono-data text-white mt-1">
              {progress.exploredAnatomyIds.length}/{ALL_ANATOMY_ORGANS.length}
            </div>
          </div>
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
            <div className="text-xs text-slate-400">Diseases Reviewed</div>
            <div className="text-2xl font-bold font-mono-data text-white mt-1">
              {progress.exploredDiseases.length}/{DISEASES_DATA.length}
            </div>
          </div>
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
            <div className="text-xs text-slate-400">Biomedical Devices</div>
            <div className="text-2xl font-bold font-mono-data text-white mt-1">
              {progress.exploredDevices.length}/{DEVICES_DATA.length}
            </div>
          </div>
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
            <div className="text-xs text-slate-400">Artificial Organs</div>
            <div className="text-2xl font-bold font-mono-data text-white mt-1">
              {progress.exploredArtificialOrgans.length}/{ARTIFICIAL_ORGANS_DATA.length}
            </div>
          </div>
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
            <div className="text-xs text-slate-400">Best Quiz Score</div>
            <div className="text-2xl font-bold font-mono-data text-cyan-400 mt-1">
              {progress.bestQuizScore !== null ? `${progress.bestQuizScore}%` : '--'}
            </div>
          </div>
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
            <div className="text-xs text-slate-400">3D Challenge Best</div>
            <div className="text-2xl font-bold font-mono-data text-teal-400 mt-1">
              {progress.challengeBestScore !== null ? `${progress.challengeBestScore}%` : '--'}
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum Alignment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-3">
          <GraduationCap className="w-6 h-6 text-cyan-400" />
          <h3 className="text-lg font-semibold text-white">Module 3 Alignment</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Built directly for Engineering Biology – Module 3: Human Organ Systems and Bio-designs, bridging biological anatomy across 10 body systems with fluid dynamics, diffusion, biomechanics, and electrical pacing.
          </p>
        </div>

        <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-3">
          <Cpu className="w-6 h-6 text-teal-400" />
          <h3 className="text-lg font-semibold text-white">Interactive Simulation Lab</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Combines a WebGL Three.js 73-structure 3D human body (with Male/Female modes, exploded dissection, and X-Ray views) with 7 animated physiological simulations.
          </p>
        </div>

        <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-3">
          <BookOpen className="w-6 h-6 text-violet-400" />
          <h3 className="text-lg font-semibold text-white">Scientific & Educational Clarity</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            3D geometry uses simplified educational models for spatial clarity, while biomedical panels distinguish clinical standards from emerging bio-designs. Content is strictly educational, not medical advice.
          </p>
        </div>
      </div>

      {/* Completed Sections Checklist */}
      <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6">
        <h3 className="text-base font-semibold text-white mb-4">Completed Learning Sections</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { id: 'anatomy', label: '3D Human Anatomy' },
            { id: 'organs', label: 'Organ Systems' },
            { id: 'diseases', label: 'Disease Explorer' },
            { id: 'devices', label: 'Biomedical Devices' },
            { id: 'artificial', label: 'Artificial Organs' },
            { id: 'quiz', label: 'Quiz & 3D Challenge' },
          ].map((sec) => {
            const done = progress.completedSections.includes(sec.id as any);
            return (
              <div
                key={sec.id}
                className={`rounded-lg border p-3 flex items-center gap-2 text-xs ${
                  done
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                    : 'bg-[#060B16] border-slate-800 text-slate-400'
                }`}
              >
                <CheckCircle2 className={`w-4 h-4 shrink-0 ${done ? 'text-emerald-400' : 'text-slate-600'}`} />
                <span>{sec.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
