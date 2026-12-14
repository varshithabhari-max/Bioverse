import React, { useState } from 'react';
import { AlertCircle, ArrowRight, Cpu, HeartHandshake, ShieldCheck } from 'lucide-react';
import { DISEASES_DATA } from '../data/diseasesData';
import { DEVICES_DATA } from '../data/devicesData';
import { OrganId } from '../data/types';

interface DiseasesExplorerSectionProps {
  selectedDiseaseId: string;
  onSelectDisease: (diseaseId: string) => void;
  onNavigateOrgan: (organId: OrganId) => void;
  onNavigateDevice: (deviceId: string) => void;
}

const ORGAN_FILTERS: { id: 'all' | OrganId; label: string }[] = [
  { id: 'all', label: 'All Organs' },
  { id: 'heart', label: 'Heart' },
  { id: 'brain', label: 'Brain' },
  { id: 'lungs', label: 'Lungs' },
  { id: 'kidneys', label: 'Kidneys' },
];

export const DiseasesExplorerSection: React.FC<DiseasesExplorerSectionProps> = ({
  selectedDiseaseId,
  onSelectDisease,
  onNavigateOrgan,
  onNavigateDevice,
}) => {
  const [organFilter, setOrganFilter] = useState<'all' | OrganId>('all');

  const filteredDiseases =
    organFilter === 'all'
      ? DISEASES_DATA
      : DISEASES_DATA.filter((d) => d.affectedOrganId === organFilter);

  const activeDisease =
    DISEASES_DATA.find((d) => d.id === selectedDiseaseId) ||
    filteredDiseases[0] ||
    DISEASES_DATA[0];

  const relatedDevices = DEVICES_DATA.filter((dev) =>
    activeDisease.relatedDeviceIds.includes(dev.id)
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Organ Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <p className="text-xs font-mono-data text-amber-400 tracking-wider uppercase">
            Pathophysiology & Bio-Engineering Context
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Disease Explorer
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Understand how common conditions alter normal organ mechanics and how biomedical devices restore physiological stability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0B1325] border border-slate-800 rounded-lg">
          {ORGAN_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setOrganFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                organFilter === tab.id
                  ? 'bg-amber-400 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Responsible Medical Disclaimer Banner */}
      <div className="bg-[#0B1325] border border-slate-800 rounded-xl px-4 py-3 flex items-start sm:items-center gap-3 text-xs text-slate-300">
        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong className="text-white">Educational Notice:</strong> Information in BioVerse is designed for Engineering Biology learning and general health literacy. It does not provide personal medical diagnosis or treatment recommendations.
        </span>
      </div>

      {/* Two-Column Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2.5">
          {filteredDiseases.map((disease) => {
            const isSelected = activeDisease.id === disease.id;
            return (
              <button
                key={disease.id}
                type="button"
                onClick={() => onSelectDisease(disease.id)}
                className={`w-full text-left rounded-xl p-4 border transition-colors ${
                  isSelected
                    ? 'bg-[#0F1B33] border-amber-400/60'
                    : 'bg-[#0B1325] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">{disease.name}</span>
                </div>
                <div className="text-xs font-mono-data text-slate-400 mt-1">
                  Affected Organ: {disease.affectedOrganName}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-data text-amber-400">
                <span>{activeDisease.category}</span>
                <span aria-hidden="true">·</span>
                <span>Affected Organ: {activeDisease.affectedOrganName}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mt-1">{activeDisease.name}</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigateOrgan(activeDisease.affectedOrganId)}
              className="px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-medium text-white flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Inspect {activeDisease.affectedOrganName}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
              <h4 className="text-xs font-mono-data text-cyan-400 mb-1">SIMPLE EXPLANATION</h4>
              <p className="text-sm text-slate-200 leading-relaxed">{activeDisease.simpleExplanation}</p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-2">What Happens in the Body</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeDisease.whatHappensInBody}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-white mb-2.5 flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-amber-400" />
                <span>Common Clinical Indicators</span>
              </h4>
              <ul className="space-y-2">
                {activeDisease.keyIndicators.map((ind) => (
                  <li key={ind} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-amber-400 font-bold" aria-hidden="true">•</span>
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-white mb-2.5 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Prevention & Awareness</span>
              </h4>
              <ul className="space-y-2">
                {activeDisease.preventionAndAwareness.map((prev) => (
                  <li key={prev} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold" aria-hidden="true">•</span>
                    <span>{prev}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Biomedical Technologies */}
          <div className="pt-4 border-t border-slate-800/80">
            <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Related Biomedical Technologies</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedDevices.map((dev) => (
                <button
                  key={dev.id}
                  type="button"
                  onClick={() => onNavigateDevice(dev.id)}
                  className="text-left bg-[#060B16] hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-lg p-3.5 transition-colors flex items-center justify-between gap-3 group"
                >
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {dev.name}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{dev.supportsOrganOrFunction}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
