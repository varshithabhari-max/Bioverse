import React from 'react';
import {
  Activity,
  ArrowRight,
  Cpu,
  Eye,
  EyeOff,
  FlaskConical,
  Info,
  Link2,
  MapPin,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { ANATOMY_ORGAN_MAP, SYSTEMS_META } from '../data/completeAnatomyData';
import { DEVICES_DATA } from '../data/devicesData';
import { DISEASES_DATA } from '../data/diseasesData';
import { OrganId } from '../data/types';

interface OrganInfoPanelProps {
  organId: string;
  beginnerMode: boolean;
  onToggleBeginnerMode: () => void;
  isHidden: boolean;
  onToggleHideOrgan: (id: string) => void;
  onSelectOrgan: (id: string) => void;
  onOpenCoreOrganLab: (id: OrganId) => void;
  onNavigateDisease: (diseaseId: string) => void;
  onNavigateDevice: (deviceId: string) => void;
  onNavigateArtificial: (artificialId: string) => void;
}

export const OrganInfoPanel: React.FC<OrganInfoPanelProps> = ({
  organId,
  beginnerMode,
  onToggleBeginnerMode,
  isHidden,
  onToggleHideOrgan,
  onSelectOrgan,
  onOpenCoreOrganLab,
  onNavigateDisease,
  onNavigateDevice,
  onNavigateArtificial,
}) => {
  const organ = ANATOMY_ORGAN_MAP[organId] || ANATOMY_ORGAN_MAP['heart'];
  const sysMeta = SYSTEMS_META[organ.system];

  const linkedDevices = (organ.linkedDeviceIds ?? [])
    .map((id) => DEVICES_DATA.find((d) => d.id === id))
    .filter(Boolean);

  const linkedDiseases = (organ.linkedDiseaseIds ?? [])
    .map((id) => DISEASES_DATA.find((d) => d.id === id))
    .filter(Boolean);

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5 space-y-4 max-h-[660px] overflow-y-auto">
      {/* 1. Organ Name & Top Controls */}
      <div className="pb-3.5 border-b border-slate-800/80 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono-data" style={{ color: sysMeta.accentHex }}>
              <span>{sysMeta.name.toUpperCase()}</span>
              {organ.sexSpecific && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase">{organ.sexSpecific} Anatomy</span>
                </>
              )}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">{organ.name}</h3>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleHideOrgan(organ.id)}
              title={isHidden ? 'Show organ in 3D view' : 'Hide organ in 3D view'}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
                isHidden
                  ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                  : 'border-slate-700 bg-[#060B16] text-slate-300 hover:text-white'
              }`}
            >
              {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{isHidden ? 'Hidden' : 'Visible'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-0.5 bg-[#060B16] border border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => !beginnerMode && onToggleBeginnerMode()}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                beginnerMode ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Beginner Mode
            </button>
            <button
              type="button"
              onClick={() => beginnerMode && onToggleBeginnerMode()}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                !beginnerMode ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Detailed Bio-Engineering
            </button>
          </div>

          {organ.coreOrganId && (
            <button
              type="button"
              onClick={() => onOpenCoreOrganLab(organ.coreOrganId!)}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <span>Deep Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Beginner Summary Callout */}
        <div className="bg-[#060B16] border border-slate-800/90 rounded-lg p-3 text-xs sm:text-sm text-cyan-100 leading-relaxed">
          <span className="font-semibold text-cyan-400">In simple terms: </span>
          {organ.beginnerSummary}
        </div>
      </div>

      {/* 2. Anatomical Location */}
      <div className="space-y-1">
        <h4 className="text-xs font-mono-data text-slate-400 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-cyan-400" />
          <span>2. ANATOMICAL LOCATION</span>
        </h4>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{organ.location}</p>
      </div>

      {/* 3. Main Functions */}
      <div className="space-y-1.5">
        <h4 className="text-xs font-mono-data text-slate-400 flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-teal-400" />
          <span>3. MAIN FUNCTIONS</span>
        </h4>
        <ul className="space-y-1">
          {organ.mainFunctions.map((fn) => (
            <li key={fn} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
              <span className="text-teal-400 font-bold" aria-hidden="true">•</span>
              <span>{fn}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. Structure and Parts */}
      {(!beginnerMode || organ.structureAndParts.length < 240) && (
        <div className="space-y-1">
          <h4 className="text-xs font-mono-data text-slate-400">4. STRUCTURE AND PARTS</h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{organ.structureAndParts}</p>
        </div>
      )}

      {/* 5. How It Works */}
      <div className="space-y-1">
        <h4 className="text-xs font-mono-data text-slate-400">5. HOW IT WORKS</h4>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{organ.howItWorks}</p>
      </div>

      {/* 6. Connects With */}
      <div className="space-y-2">
        <h4 className="text-xs font-mono-data text-slate-400 flex items-center gap-1.5">
          <Link2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>6. CONNECTS WITH</span>
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {organ.connectsWith.map((connId) => {
            const target = ANATOMY_ORGAN_MAP[connId];
            if (!target) return null;
            return (
              <button
                key={connId}
                type="button"
                onClick={() => onSelectOrgan(connId)}
                className="px-2.5 py-1 rounded-md bg-[#060B16] hover:bg-slate-800 border border-slate-700 text-xs text-slate-200 hover:text-cyan-300 transition-colors"
              >
                {target.name.split(' (')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7. Common Diseases and Disorders */}
      <div className="space-y-1.5">
        <h4 className="text-xs font-mono-data text-slate-400 flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
          <span>7. COMMON DISEASES & DISORDERS</span>
        </h4>
        <div className="text-xs sm:text-sm text-slate-300">
          {organ.commonDiseases.join(' · ')}
        </div>
        {linkedDiseases.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {linkedDiseases.map((dis) =>
              dis ? (
                <button
                  key={dis.id}
                  type="button"
                  onClick={() => onNavigateDisease(dis.id)}
                  className="px-2.5 py-1 rounded-md bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-[11px] font-medium text-amber-300 flex items-center gap-1 transition-colors"
                >
                  <span>Explore {dis.name.split(' (')[0]}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              ) : null
            )}
          </div>
        )}
      </div>

      {/* 8. Biomedical Engineering Applications */}
      <div className="bg-[#060B16] border border-slate-800 rounded-lg p-3.5 space-y-2">
        <h4 className="text-xs font-mono-data text-cyan-400 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5" />
          <span>8. BIOMEDICAL ENGINEERING APPLICATIONS</span>
        </h4>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{organ.biomedicalEngineering}</p>

        {(linkedDevices.length > 0 || organ.linkedArtificialId) && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {linkedDevices.map((dev) =>
              dev ? (
                <button
                  key={dev.id}
                  type="button"
                  onClick={() => onNavigateDevice(dev.id)}
                  className="px-2.5 py-1 rounded-md bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-[11px] font-medium text-cyan-300 flex items-center gap-1 transition-colors"
                >
                  <span>{dev.name}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              ) : null
            )}
            {organ.linkedArtificialId && (
              <button
                type="button"
                onClick={() => onNavigateArtificial(organ.linkedArtificialId!)}
                className="px-2.5 py-1 rounded-md bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 text-[11px] font-medium text-teal-300 flex items-center gap-1 transition-colors"
              >
                <FlaskConical className="w-3 h-3" />
                <span>Artificial Organ Comparison</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* 9. Interesting Facts */}
      <div className="space-y-1.5">
        <h4 className="text-xs font-mono-data text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span>9. INTERESTING FACTS</span>
        </h4>
        <ul className="space-y-1">
          {organ.interestingFacts.map((fact) => (
            <li key={fact} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
              <span className="text-violet-400 font-bold" aria-hidden="true">•</span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Simplified Educational Representation Notice */}
      <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-start gap-1.5">
        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        <span>
          3D geometry uses simplified educational anatomical models to clarify spatial relationships and system connections.
        </span>
      </div>
    </div>
  );
};
