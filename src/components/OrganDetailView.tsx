import React from 'react';
import { Activity, AlertTriangle, ArrowRight, Cpu, HeartPulse, ShieldAlert } from 'lucide-react';
import { ORGAN_LIST, ORGANS_DATA } from '../data/organsData';
import { DISEASES_DATA } from '../data/diseasesData';
import { DEVICES_DATA } from '../data/devicesData';
import { OrganId } from '../data/types';
import { OrganSimulationSwitcher } from './simulations/OrganSimulations';

interface OrganDetailViewProps {
  selectedOrgan: OrganId;
  onSelectOrgan: (id: OrganId) => void;
  onNavigateDisease: (diseaseId: string) => void;
  onNavigateDevice: (deviceId: string) => void;
  onNavigate3D: (organId: OrganId) => void;
}

export const OrganDetailView: React.FC<OrganDetailViewProps> = ({
  selectedOrgan,
  onSelectOrgan,
  onNavigateDisease,
  onNavigateDevice,
  onNavigate3D,
}) => {
  const organ = ORGANS_DATA[selectedOrgan];
  const linkedDiseases = DISEASES_DATA.filter((d) => organ.commonDiseaseIds.includes(d.id));
  const linkedDevices = DEVICES_DATA.filter((dev) => organ.deviceIds.includes(dev.id));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Organ Tab Selector */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <p className="text-xs font-mono-data text-cyan-400 tracking-wider uppercase">
            Engineering Biology · Module 3 Organ Systems
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            {organ.name} — {organ.system}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">{organ.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#0B1325] border border-slate-800 rounded-lg">
            {ORGAN_LIST.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => onSelectOrgan(o.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedOrgan === o.id
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {o.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate3D(selectedOrgan)}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <span>View in 3D Explorer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Physiological Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {organ.metrics.map((m) => (
          <div key={m.label} className="bg-[#0B1325] border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400">{m.label}</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold font-mono-data text-white">{m.value}</span>
              <span className="text-xs font-mono-data text-cyan-400">{m.unit}</span>
            </div>
            <div className="text-xs text-slate-500 mt-1">{m.note}</div>
          </div>
        ))}
      </div>

      {/* Interactive Physiological Animation */}
      <OrganSimulationSwitcher organId={selectedOrgan} />

      {/* Location, Structure & Primary Functions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-5">
          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-cyan-400" />
              <span>Location & Structural Anatomy</span>
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mt-2.5">
              <strong className="text-white font-medium">Anatomical Location: </strong>
              {organ.location}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed mt-3">
              <strong className="text-white font-medium">Tissue & Structure: </strong>
              {organ.structureSummary}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800/80">
            <h4 className="text-sm font-semibold text-white mb-2">{organ.extraOverviewTitle}</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{organ.extraOverviewText}</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-5">
          <div>
            <h3 className="text-lg font-semibold text-white">{organ.subStructuresTitle}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-3">
              {organ.subStructures.map((sub) => (
                <div key={sub.id} className="bg-[#060B16] border border-slate-800/90 rounded-lg p-4">
                  <div className="text-sm font-semibold text-white">{sub.name}</div>
                  <div className="text-xs font-mono-data text-teal-400 mt-0.5">{sub.role}</div>
                  <p className="text-xs text-slate-300 leading-relaxed mt-2">{sub.details}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80">
            <h4 className="text-sm font-semibold text-white mb-2.5 flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-400" />
              <span>Core Physiological Functions</span>
            </h4>
            <ul className="space-y-2">
              {organ.functions.map((fn) => (
                <li key={fn} className="text-sm text-slate-300 flex items-start gap-2.5">
                  <span className="text-cyan-400 font-bold mt-0.5" aria-hidden="true">•</span>
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Step-by-Step Physiological Process */}
      <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">{organ.processTitle}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {organ.processSteps.map((st) => (
            <div key={st.step} className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
              <div className="text-xs font-mono-data text-cyan-400">STEP 0{st.step}</div>
              <div className="text-sm font-semibold text-white mt-1">{st.title}</div>
              <p className="text-xs text-slate-300 leading-relaxed mt-2">{st.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Linked Diseases & Biomedical Devices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Common Diseases */}
        <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Common {organ.name} Diseases</span>
            </h3>
            <span className="text-xs text-slate-400">Click to inspect</span>
          </div>
          <div className="space-y-3">
            {linkedDiseases.map((disease) => (
              <button
                key={disease.id}
                type="button"
                onClick={() => onNavigateDisease(disease.id)}
                className="w-full text-left bg-[#060B16] hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-lg p-4 transition-colors group"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-white group-hover:text-amber-300 transition-colors">
                    {disease.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-300 shrink-0" />
                </div>
                <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{disease.simpleExplanation}</p>
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 mt-4 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Educational biology overview only — not for personal medical diagnosis.</span>
          </p>
        </div>

        {/* Biomedical Devices */}
        <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Associated Biomedical Devices</span>
            </h3>
            <span className="text-xs text-slate-400">Click to inspect</span>
          </div>
          <div className="space-y-3">
            {linkedDevices.map((dev) => (
              <button
                key={dev.id}
                type="button"
                onClick={() => onNavigateDevice(dev.id)}
                className="w-full text-left bg-[#060B16] hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-lg p-4 transition-colors group"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {dev.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0" />
                </div>
                <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{dev.whatItIs}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
