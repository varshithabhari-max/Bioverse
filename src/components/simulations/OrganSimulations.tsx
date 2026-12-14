import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { OrganId } from '../../data/types';

/* -------------------------------------------------------------------------- */
/* 1. HEART PUMP & BLOOD CIRCULATION ANIMATION                                */
/* -------------------------------------------------------------------------- */
export const HeartPumpSimulation: React.FC = () => {
  const [bpm, setBpm] = useState(72);
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0); // 0..1 within cardiac cycle
  const [activeChamber, setActiveChamber] = useState<'ra' | 'rv' | 'la' | 'lv'>('lv');

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((prev) => (prev + dt * (bpm / 60)) % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, bpm]);

  const isAtrialSystole = phase < 0.22;
  const isVentricularSystole = phase >= 0.24 && phase < 0.58;
  const stageLabel = isAtrialSystole
    ? 'Atrial Systole — Atria contract, AV valves open'
    : isVentricularSystole
    ? 'Ventricular Systole — Ventricles eject blood to Lungs & Aorta'
    : 'Diastole — Chambers relax and refill with venous blood';

  const chamberInfo: Record<'ra' | 'rv' | 'la' | 'lv', string> = {
    ra: 'Right Atrium receives deoxygenated blood from the Vena Cava.',
    rv: 'Right Ventricle pumps deoxygenated blood through the Pulmonary Artery to the lungs.',
    la: 'Left Atrium receives freshly oxygenated blood from the Pulmonary Veins.',
    lv: 'Left Ventricle ejects high-pressure oxygenated blood into the systemic Aorta.',
  };

  const atrialScale = isAtrialSystole ? 0.92 : 1.03;
  const ventScale = isVentricularSystole ? 0.91 : 1.04;

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">Cardiac Pumping & Circulation Simulator</h4>
          <p className="text-xs text-slate-400 mt-0.5">{stageLabel}</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <span>Heart Rate:</span>
            <input
              type="range"
              min={45}
              max={150}
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-24 accent-rose-500 cursor-pointer"
            />
            <span className="font-mono-data text-rose-300 w-14">{bpm} BPM</span>
          </label>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5 transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-8 bg-[#060B16] border border-slate-800/80 rounded-lg p-3">
          <svg viewBox="0 0 460 280" className="w-full h-auto" role="img" aria-label="Animated Four-Chamber Heart Pumping Diagram">
            {/* Pulmonary & Systemic Vessels */}
            <path d="M90 35 L90 95" stroke="#38BDF8" strokeWidth="14" strokeLinecap="round" strokeOpacity="0.35" />
            <path
              d="M90 35 L90 95"
              stroke="#38BDF8"
              strokeWidth="4"
              className={playing ? 'animate-bio-flow' : ''}
            />
            <text x="20" y="30" fill="#7DD3FC" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Vena Cava (O2-poor)
            </text>

            {/* Pulmonary Artery out from RV */}
            <path d="M165 155 C165 90 190 48 228 40" fill="none" stroke="#38BDF8" strokeWidth="12" strokeOpacity="0.35" />
            <path
              d="M165 155 C165 90 190 48 228 40"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3.5"
              className={playing ? 'animate-bio-flow' : ''}
            />
            <text x="172" y="25" fill="#7DD3FC" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              To Lungs
            </text>

            {/* Pulmonary Vein into LA */}
            <path d="M390 80 L315 95" fill="none" stroke="#F43F5E" strokeWidth="12" strokeOpacity="0.35" />
            <path
              d="M390 80 L315 95"
              fill="none"
              stroke="#FB7185"
              strokeWidth="3.5"
              className={playing ? 'animate-bio-flow' : ''}
            />
            <text x="330" y="66" fill="#FDA4AF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              From Lungs (O2-rich)
            </text>

            {/* Aorta out from LV */}
            <path d="M275 160 C275 75 305 25 352 44" fill="none" stroke="#F43F5E" strokeWidth="14" strokeOpacity="0.4" />
            <path
              d="M275 160 C275 75 305 25 352 44"
              fill="none"
              stroke="#FDA4AF"
              strokeWidth="4"
              className={playing ? 'animate-bio-flow' : ''}
            />
            <text x="342" y="25" fill="#FDA4AF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Aorta (To Body)
            </text>

            {/* Right Atrium (viewer's left) */}
            <g
              onClick={() => setActiveChamber('ra')}
              className="cursor-pointer"
              transform={`translate(128, 108) scale(${atrialScale}) translate(-128, -108)`}
            >
              <rect
                x="78"
                y="76"
                width="100"
                height="64"
                rx="22"
                fill="#0369A1"
                fillOpacity="0.85"
                stroke={activeChamber === 'ra' ? '#FFFFFF' : '#38BDF8'}
                strokeWidth={activeChamber === 'ra' ? 2.5 : 1.5}
              />
              <text x="128" y="106" textAnchor="middle" fill="#F0F9FF" fontSize="11" fontWeight="600">
                Right Atrium
              </text>
              <text x="128" y="122" textAnchor="middle" fill="#BAE6FD" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                Deoxygenated
              </text>
            </g>

            {/* Right Ventricle */}
            <g
              onClick={() => setActiveChamber('rv')}
              className="cursor-pointer"
              transform={`translate(142, 200) scale(${ventScale}) translate(-142, -200)`}
            >
              <path
                d="M84 152 L198 152 L198 242 C154 252 104 234 84 190 Z"
                fill="#0284C7"
                fillOpacity="0.85"
                stroke={activeChamber === 'rv' ? '#FFFFFF' : '#38BDF8'}
                strokeWidth={activeChamber === 'rv' ? 2.5 : 1.5}
              />
              <text x="142" y="196" textAnchor="middle" fill="#F0F9FF" fontSize="11" fontWeight="600">
                Right Ventricle
              </text>
              <text x="142" y="212" textAnchor="middle" fill="#BAE6FD" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                Low Pressure
              </text>
            </g>

            {/* Muscular Septum */}
            <rect x="200" y="84" width="12" height="162" rx="6" fill="#334155" />

            {/* Left Atrium */}
            <g
              onClick={() => setActiveChamber('la')}
              className="cursor-pointer"
              transform={`translate(268, 108) scale(${atrialScale}) translate(-268, -108)`}
            >
              <rect
                x="216"
                y="76"
                width="104"
                height="64"
                rx="22"
                fill="#BE123C"
                fillOpacity="0.85"
                stroke={activeChamber === 'la' ? '#FFFFFF' : '#FB7185'}
                strokeWidth={activeChamber === 'la' ? 2.5 : 1.5}
              />
              <text x="268" y="106" textAnchor="middle" fill="#FFF1F2" fontSize="11" fontWeight="600">
                Left Atrium
              </text>
              <text x="268" y="122" textAnchor="middle" fill="#FECDD3" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                Oxygenated
              </text>
            </g>

            {/* Left Ventricle (thicker wall) */}
            <g
              onClick={() => setActiveChamber('lv')}
              className="cursor-pointer"
              transform={`translate(268, 202) scale(${ventScale}) translate(-268, -202)`}
            >
              <path
                d="M216 152 L322 152 C324 205 296 248 228 256 L216 244 Z"
                fill="#E11D48"
                fillOpacity="0.9"
                stroke={activeChamber === 'lv' ? '#FFFFFF' : '#FDA4AF'}
                strokeWidth={activeChamber === 'lv' ? 3 : 2}
              />
              <text x="264" y="196" textAnchor="middle" fill="#FFF1F2" fontSize="11" fontWeight="600">
                Left Ventricle
              </text>
              <text x="264" y="212" textAnchor="middle" fill="#FECDD3" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                High Pressure
              </text>
            </g>

            {/* Tricuspid & Mitral Valves indicator */}
            <line
              x1={isAtrialSystole ? '115' : '108'}
              y1="146"
              x2={isAtrialSystole ? '125' : '150'}
              y2={isAtrialSystole ? '160' : '146'}
              stroke="#FDE047"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1={isAtrialSystole ? '252' : '244'}
              y1="146"
              x2={isAtrialSystole ? '262' : '288'}
              y2={isAtrialSystole ? '160' : '146'}
              stroke="#FDE047"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="md:col-span-4 space-y-3">
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-3.5">
            <div className="text-xs font-mono-data text-cyan-400 mb-1">SELECTED CHAMBER</div>
            <div className="text-sm font-semibold text-white mb-1">
              {activeChamber === 'ra' && 'Right Atrium'}
              {activeChamber === 'rv' && 'Right Ventricle'}
              {activeChamber === 'la' && 'Left Atrium'}
              {activeChamber === 'lv' && 'Left Ventricle'}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{chamberInfo[activeChamber]}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-900/70 border border-slate-800 rounded-lg p-2.5">
              <div className="text-sky-400 font-medium">Pulmonary Side</div>
              <div className="text-slate-400 mt-0.5">Deoxygenated blood pumped to lungs</div>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-lg p-2.5">
              <div className="text-rose-400 font-medium">Systemic Side</div>
              <div className="text-slate-400 mt-0.5">Oxygenated blood pumped to body</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. BRAIN INTERACTIVE REGIONS & SYNAPTIC SIGNAL DIAGRAM                     */
/* -------------------------------------------------------------------------- */
type BrainRegionKey = 'frontal' | 'parietal' | 'occipital' | 'temporal' | 'cerebellum' | 'brainstem';

const BRAIN_REGIONS: Record<
  BrainRegionKey,
  { name: string; lobeGroup: string; color: string; summary: string; keyFunctions: string[] }
> = {
  frontal: {
    name: 'Frontal Lobe',
    lobeGroup: 'Cerebrum (Anterior)',
    color: '#8B5CF6',
    summary: 'Executive command center behind the forehead governing planning, speech production (Broca’s area), and voluntary motor output.',
    keyFunctions: ['Decision making & problem solving', 'Primary motor cortex movement initiation', 'Working memory & impulse control'],
  },
  parietal: {
    name: 'Parietal Lobe',
    lobeGroup: 'Cerebrum (Superior)',
    color: '#06B6D4',
    summary: 'Integrates touch, temperature, pain, and spatial body awareness (proprioception) across the somatosensory cortex.',
    keyFunctions: ['Tactile & pressure perception', '3D spatial navigation & orientation', 'Reading & mathematical processing'],
  },
  occipital: {
    name: 'Occipital Lobe',
    lobeGroup: 'Cerebrum (Posterior)',
    color: '#3B82F6',
    summary: 'Dedicated visual processing center decoding light, edges, color, depth, and motion relayed from the optic nerves.',
    keyFunctions: ['Primary visual cortex mapping', 'Object & face recognition pathways', 'Motion & color discrimination'],
  },
  temporal: {
    name: 'Temporal Lobe',
    lobeGroup: 'Cerebrum (Lateral)',
    color: '#14B8A6',
    summary: 'Processes auditory signals, language comprehension (Wernicke’s area), and interacts with the hippocampus for memory storage.',
    keyFunctions: ['Hearing & speech comprehension', 'Declarative memory encoding', 'Emotional sound recognition'],
  },
  cerebellum: {
    name: 'Cerebellum',
    lobeGroup: 'Hindbrain Motor Coordinator',
    color: '#EC4899',
    summary: 'Contains over half of the brain’s neurons in tightly folded folia, refining balance, posture, and millisecond motor timing.',
    keyFunctions: ['Posture & equilibrium balance', 'Smooth coordinated limb motion', 'Motor skill learning'],
  },
  brainstem: {
    name: 'Brainstem (Midbrain, Pons, Medulla)',
    lobeGroup: 'Autonomic Life Relay',
    color: '#F59E0B',
    summary: 'Vital stalk linking the cerebral hemispheres to the spinal cord, maintaining automatic heartbeat, breathing, and consciousness.',
    keyFunctions: ['Automatic respiratory & cardiac rhythm', 'Blood pressure & swallowing reflexes', 'Cranial nerve relay'],
  },
};

export const BrainRegionsSimulation: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<BrainRegionKey>('frontal');
  const [pulseActive, setPulseActive] = useState(true);

  const info = BRAIN_REGIONS[selectedRegion];

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">Interactive Brain Regions & Neural Pathway Map</h4>
          <p className="text-xs text-slate-400 mt-0.5">Click any region on the sagittal diagram to inspect its engineering biology role.</p>
        </div>
        <button
          type="button"
          onClick={() => setPulseActive((v) => !v)}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5 transition-colors"
        >
          {pulseActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{pulseActive ? 'Pause Signals' : 'Animate Signals'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 bg-[#060B16] border border-slate-800/80 rounded-lg p-3">
          <svg viewBox="0 0 420 280" className="w-full h-auto" role="img" aria-label="Interactive Brain Lobes Diagram">
            {/* Frontal Lobe */}
            <path
              d="M78 148 C72 86 116 42 184 40 L196 128 L128 164 C98 166 82 158 78 148 Z"
              fill={BRAIN_REGIONS.frontal.color}
              fillOpacity={selectedRegion === 'frontal' ? 0.85 : 0.45}
              stroke={selectedRegion === 'frontal' ? '#FFFFFF' : '#A78BFA'}
              strokeWidth={selectedRegion === 'frontal' ? 2.5 : 1.2}
              className="cursor-pointer transition-opacity"
              onClick={() => setSelectedRegion('frontal')}
            />
            {/* Parietal Lobe */}
            <path
              d="M184 40 C248 36 300 62 320 112 L248 134 L196 128 Z"
              fill={BRAIN_REGIONS.parietal.color}
              fillOpacity={selectedRegion === 'parietal' ? 0.85 : 0.45}
              stroke={selectedRegion === 'parietal' ? '#FFFFFF' : '#67E8F9'}
              strokeWidth={selectedRegion === 'parietal' ? 2.5 : 1.2}
              className="cursor-pointer transition-opacity"
              onClick={() => setSelectedRegion('parietal')}
            />
            {/* Occipital Lobe */}
            <path
              d="M320 112 C340 144 334 184 298 198 L258 176 L248 134 Z"
              fill={BRAIN_REGIONS.occipital.color}
              fillOpacity={selectedRegion === 'occipital' ? 0.85 : 0.45}
              stroke={selectedRegion === 'occipital' ? '#FFFFFF' : '#93C5FD'}
              strokeWidth={selectedRegion === 'occipital' ? 2.5 : 1.2}
              className="cursor-pointer transition-opacity"
              onClick={() => setSelectedRegion('occipital')}
            />
            {/* Temporal Lobe */}
            <path
              d="M128 164 L196 128 L248 134 L258 176 C220 198 158 198 128 164 Z"
              fill={BRAIN_REGIONS.temporal.color}
              fillOpacity={selectedRegion === 'temporal' ? 0.85 : 0.45}
              stroke={selectedRegion === 'temporal' ? '#FFFFFF' : '#5EEAD4'}
              strokeWidth={selectedRegion === 'temporal' ? 2.5 : 1.2}
              className="cursor-pointer transition-opacity"
              onClick={() => setSelectedRegion('temporal')}
            />
            {/* Cerebellum */}
            <ellipse
              cx="268"
              cy="214"
              rx="42"
              ry="26"
              fill={BRAIN_REGIONS.cerebellum.color}
              fillOpacity={selectedRegion === 'cerebellum' ? 0.85 : 0.5}
              stroke={selectedRegion === 'cerebellum' ? '#FFFFFF' : '#F9A8D4'}
              strokeWidth={selectedRegion === 'cerebellum' ? 2.5 : 1.2}
              className="cursor-pointer transition-opacity"
              onClick={() => setSelectedRegion('cerebellum')}
            />
            {/* Brainstem */}
            <path
              d="M196 184 L224 184 L218 264 L194 264 Z"
              fill={BRAIN_REGIONS.brainstem.color}
              fillOpacity={selectedRegion === 'brainstem' ? 0.88 : 0.52}
              stroke={selectedRegion === 'brainstem' ? '#FFFFFF' : '#FCD34D'}
              strokeWidth={selectedRegion === 'brainstem' ? 2.5 : 1.2}
              className="cursor-pointer transition-opacity"
              onClick={() => setSelectedRegion('brainstem')}
            />

            {/* Animated Neural Action Potential Tracts */}
            <path
              d="M206 258 L206 164 L145 105"
              fill="none"
              stroke="#E9D5FF"
              strokeWidth="2.5"
              className={pulseActive ? 'animate-bio-flow' : ''}
            />
            <path
              d="M206 164 L258 94 L302 152"
              fill="none"
              stroke="#A5F3FC"
              strokeWidth="2"
              className={pulseActive ? 'animate-bio-flow' : ''}
            />
            <path
              d="M208 200 L264 214"
              fill="none"
              stroke="#FBCFE8"
              strokeWidth="2"
              className={pulseActive ? 'animate-bio-flow' : ''}
            />

            {/* Labels */}
            <text x="134" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" className="pointer-events-none">
              Frontal
            </text>
            <text x="248" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" className="pointer-events-none">
              Parietal
            </text>
            <text x="296" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" className="pointer-events-none">
              Occipital
            </text>
            <text x="195" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" className="pointer-events-none">
              Temporal
            </text>
            <text x="268" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" className="pointer-events-none">
              Cerebellum
            </text>
            <text x="150" y="246" textAnchor="end" fill="#FDE68A" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
              Brainstem
            </text>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(BRAIN_REGIONS) as BrainRegionKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedRegion(key)}
                className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                  selectedRegion === key
                    ? 'bg-violet-500/20 border-violet-400 text-white font-medium'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {BRAIN_REGIONS[key].name.replace(' (Midbrain, Pons, Medulla)', '')}
              </button>
            ))}
          </div>
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
            <div className="text-xs font-mono-data text-violet-400">{info.lobeGroup}</div>
            <h5 className="text-base font-semibold text-white mt-0.5">{info.name}</h5>
            <p className="text-xs text-slate-300 leading-relaxed mt-2">{info.summary}</p>
            <ul className="mt-3 space-y-1.5">
              {info.keyFunctions.map((fn) => (
                <li key={fn} className="text-xs text-slate-300 flex items-start gap-2">
                  <span className="text-violet-400 font-bold" aria-hidden="true">•</span>
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. LUNGS BREATHING & ALVEOLAR GAS EXCHANGE ANIMATION                       */
/* -------------------------------------------------------------------------- */
export const LungBreathingSimulation: React.FC = () => {
  const [respRate, setRespRate] = useState(15); // breaths/min
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0); // 0..1

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setCycle((prev) => (prev + dt * (respRate / 60)) % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, respRate]);

  // smooth sine wave 0..1..0
  const breathProgress = 0.5 - 0.5 * Math.cos(cycle * Math.PI * 2);
  const isInhaling = cycle < 0.5;
  const lungScaleX = 0.94 + breathProgress * 0.14;
  const lungScaleY = 0.94 + breathProgress * 0.1;
  const diaphragmY = 204 + breathProgress * 22;

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">Inhalation / Exhalation & Alveolar Gas Exchange</h4>
          <p className="text-xs text-slate-400 mt-0.5">
            {isInhaling
              ? 'Inhalation: Diaphragm contracts downward, ribs expand, O2 enters alveoli'
              : 'Exhalation: Diaphragm relaxes upward, lung tissue recoils, CO2 exits'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <span>Breaths/min:</span>
            <input
              type="range"
              min={8}
              max={32}
              value={respRate}
              onChange={(e) => setRespRate(Number(e.target.value))}
              className="w-24 accent-cyan-400 cursor-pointer"
            />
            <span className="font-mono-data text-cyan-300 w-10">{respRate}</span>
          </label>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5 transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Left: Thoracic Mechanics */}
        <div className="md:col-span-6 bg-[#060B16] border border-slate-800/80 rounded-lg p-3">
          <svg viewBox="0 0 320 260" className="w-full h-auto" role="img" aria-label="Breathing Inhalation and Exhalation Animation">
            {/* Trachea */}
            <rect x="151" y="20" width="18" height="58" rx="4" fill="#0E7490" stroke="#67E8F9" strokeWidth="1.5" />
            {[28, 38, 48, 58, 68].map((y) => (
              <line key={y} x1="152" y1={y} x2="168" y2={y} stroke="#A5F3FC" strokeWidth="1.2" strokeOpacity="0.6" />
            ))}
            {/* Airflow indicator */}
            <path
              d={isInhaling ? 'M160 12 L160 76' : 'M160 76 L160 12'}
              stroke={isInhaling ? '#22D3EE' : '#F59E0B'}
              strokeWidth="3"
              className={playing ? 'animate-bio-flow' : ''}
            />

            {/* Right & Left Lungs scaling */}
            <g transform={`translate(160, 140) scale(${lungScaleX}, ${lungScaleY}) translate(-160, -140)`}>
              <path
                d="M150 82 C112 82 74 120 74 176 C74 196 106 200 148 190 Z"
                fill="#0891B2"
                fillOpacity="0.65"
                stroke="#22D3EE"
                strokeWidth="2"
              />
              <path
                d="M170 82 C208 82 246 120 246 176 C246 196 214 200 172 190 Z"
                fill="#0891B2"
                fillOpacity="0.65"
                stroke="#22D3EE"
                strokeWidth="2"
              />
              {/* Bronchioles */}
              <path d="M154 78 L118 128 M128 115 L106 148 M166 78 L202 128 M192 115 L214 148" stroke="#67E8F9" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Diaphragm Muscle */}
            <path
              d={`M64 226 Q160 ${diaphragmY - 38} 256 226`}
              fill="none"
              stroke="#F43F5E"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <text x="160" y="246" textAnchor="middle" fill="#FDA4AF" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
              Diaphragm ({isInhaling ? 'Contracting ↓' : 'Relaxing ↑'})
            </text>
          </svg>
        </div>

        {/* Right: Alveolus Gas Exchange Inset */}
        <div className="md:col-span-6 bg-[#060B16] border border-slate-800/80 rounded-lg p-3">
          <svg viewBox="0 0 320 260" className="w-full h-auto" role="img" aria-label="Alveolus Oxygen and CO2 Gas Exchange">
            <text x="16" y="22" fill="#94A3B8" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
              ALVEOLAR-CAPILLARY GAS EXCHANGE
            </text>
            {/* Alveolar Sac */}
            <circle cx="160" cy="110" r={54 + breathProgress * 6} fill="#083344" stroke="#22D3EE" strokeWidth="2" />
            <text x="160" y="96" textAnchor="middle" fill="#A5F3FC" fontSize="11" fontWeight="600">
              Alveolus Air Sac
            </text>
            <text x="160" y="114" textAnchor="middle" fill="#67E8F9" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              pO2 104 mmHg
            </text>

            {/* Pulmonary Capillary Blood Vessel */}
            <path
              d="M28 198 C90 198 112 182 160 182 C208 182 230 198 292 198"
              fill="none"
              stroke="#475569"
              strokeWidth="28"
              strokeLinecap="round"
            />
            {/* Flow from blue (deoxygenated) to red (oxygenated) */}
            <path
              d="M28 198 C90 198 112 182 160 182"
              fill="none"
              stroke="#0284C7"
              strokeWidth="16"
              strokeLinecap="round"
              strokeOpacity="0.65"
            />
            <path
              d="M160 182 C208 182 230 198 292 198"
              fill="none"
              stroke="#E11D48"
              strokeWidth="16"
              strokeLinecap="round"
              strokeOpacity="0.75"
            />

            {/* Animated Diffusion Arrows */}
            <path
              d="M140 132 L140 176"
              stroke="#22D3EE"
              strokeWidth="3"
              className={playing ? 'animate-bio-flow' : ''}
            />
            <text x="118" y="156" textAnchor="end" fill="#22D3EE" fontSize="10.5" fontWeight="600">
              O2 In ↓
            </text>

            <path
              d="M182 176 L182 132"
              stroke="#F59E0B"
              strokeWidth="3"
              className={playing ? 'animate-bio-flow' : ''}
            />
            <text x="200" y="156" fill="#FBBF24" fontSize="10.5" fontWeight="600">
              ↑ CO2 Out
            </text>

            <text x="34" y="234" fill="#7DD3FC" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Venous RBC (O2-poor)
            </text>
            <text x="288" y="234" textAnchor="end" fill="#FDA4AF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Arterial RBC (O2-rich)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. KIDNEY NEPHRON BLOOD FILTRATION ANIMATION                               */
/* -------------------------------------------------------------------------- */
export const KidneyFiltrationSimulation: React.FC = () => {
  const [pressure, setPressure] = useState(55); // Glomerular capillary pressure mmHg
  const [playing, setPlaying] = useState(true);
  const [activeStage, setActiveStage] = useState<'filtration' | 'reabsorption' | 'secretion' | 'excretion'>('filtration');

  const estimatedGfr = Math.round((pressure - 30) * 4.4);

  const stageDescriptions = {
    filtration: '1. Glomerular Filtration: Arterial pressure forces water, urea, glucose, and ions into Bowman’s capsule while keeping RBCs & proteins in blood.',
    reabsorption: '2. Tubular Reabsorption: Over 99% of filtered water, glucose, and essential electrolytes are reclaimed into surrounding capillaries.',
    secretion: '3. Tubular Secretion: Excess H+, K+, and drug metabolites are actively secreted from blood into the distal tubule.',
    excretion: '4. Urine Excretion: Concentrated waste filtrate (~1.5 L/day) exits via the collecting duct to the renal pelvis and ureter.',
  };

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">Nephron Ultrafiltration & Urine Formation Simulator</h4>
          <p className="text-xs text-slate-400 mt-0.5">Adjust glomerular pressure and inspect how each nephron segment purifies blood.</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <span>Glomerular Pressure:</span>
            <input
              type="range"
              min={40}
              max={70}
              value={pressure}
              onChange={(e) => setPressure(Number(e.target.value))}
              className="w-24 accent-teal-400 cursor-pointer"
            />
            <span className="font-mono-data text-teal-300 w-24">
              {pressure} mmHg (~{Math.max(20, estimatedGfr)} GFR)
            </span>
          </label>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5 transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-8 bg-[#060B16] border border-slate-800/80 rounded-lg p-3">
          <svg viewBox="0 0 460 250" className="w-full h-auto" role="img" aria-label="Nephron Blood Filtration Diagram">
            {/* Afferent & Efferent Arteriole + Glomerulus */}
            <path d="M20 74 L92 74" stroke="#E11D48" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.45" />
            <path d="M20 74 L92 74" stroke="#FB7185" strokeWidth="3.5" className={playing ? 'animate-bio-flow' : ''} />
            <text x="20" y="56" fill="#FDA4AF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Unfiltered Blood In
            </text>

            {/* Bowman's Capsule */}
            <g onClick={() => setActiveStage('filtration')} className="cursor-pointer">
              <circle
                cx="118"
                cy="86"
                r="36"
                fill="#0F766E"
                fillOpacity="0.32"
                stroke={activeStage === 'filtration' ? '#FFFFFF' : '#2DD4BF'}
                strokeWidth={activeStage === 'filtration' ? 2.5 : 1.5}
              />
              {/* Glomerulus capillary knot */}
              <path
                d="M96 78 C110 60 132 70 124 90 C118 106 100 100 112 82"
                fill="none"
                stroke="#F43F5E"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <text x="118" y="138" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontWeight="600">
                1. Glomerulus
              </text>
            </g>

            {/* Clean Blood leaving Efferent Arteriole -> Peritubular */}
            <path d="M132 68 L220 42 L345 42" fill="none" stroke="#E11D48" strokeWidth="6" strokeOpacity="0.4" />
            <path d="M132 68 L220 42 L345 42" fill="none" stroke="#FDA4AF" strokeWidth="2.5" className={playing ? 'animate-bio-flow' : ''} />
            <text x="280" y="30" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Filtered Clean Blood Out
            </text>

            {/* Renal Tubule + Loop of Henle */}
            <path
              d="M154 88 L215 88 L215 198 C215 224 265 224 265 198 L265 92 L356 92"
              fill="none"
              stroke="#14B8A6"
              strokeWidth="14"
              strokeLinecap="round"
              strokeOpacity="0.35"
            />
            <path
              d="M154 88 L215 88 L215 198 C215 224 265 224 265 198 L265 92 L356 92"
              fill="none"
              stroke="#5EEAD4"
              strokeWidth="3.5"
              className={playing ? 'animate-bio-flow' : ''}
            />

            {/* Reabsorption Arrows (Tubule -> Capillary) */}
            <g onClick={() => setActiveStage('reabsorption')} className="cursor-pointer">
              <path d="M188 84 L188 52" stroke="#38BDF8" strokeWidth="3" className={playing ? 'animate-bio-flow' : ''} />
              <rect
                x="154"
                y="98"
                width="64"
                height="26"
                rx="6"
                fill="#060B16"
                stroke={activeStage === 'reabsorption' ? '#FFFFFF' : '#0EA5E9'}
              />
              <text x="186" y="114" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
                2. Reabsorb
              </text>
            </g>

            {/* Secretion Arrows (Capillary -> Tubule) */}
            <g onClick={() => setActiveStage('secretion')} className="cursor-pointer">
              <path d="M302 48 L302 84" stroke="#F59E0B" strokeWidth="3" className={playing ? 'animate-bio-flow' : ''} />
              <rect
                x="274"
                y="102"
                width="64"
                height="26"
                rx="6"
                fill="#060B16"
                stroke={activeStage === 'secretion' ? '#FFFFFF' : '#F59E0B'}
              />
              <text x="306" y="118" textAnchor="middle" fill="#FCD34D" fontSize="9.5">
                3. Secrete
              </text>
            </g>

            {/* Collecting Duct & Urine Output */}
            <g onClick={() => setActiveStage('excretion')} className="cursor-pointer">
              <path d="M366 64 L366 218" stroke="#EAB308" strokeWidth="14" strokeLinecap="round" strokeOpacity="0.35" />
              <path d="M366 64 L366 218" stroke="#FDE047" strokeWidth="3.5" className={playing ? 'animate-bio-flow' : ''} />
              <text x="380" y="150" fill="#FDE047" fontSize="10.5" fontWeight="600">
                4. Urine
              </text>
              <text x="380" y="164" fill="#FEF08A" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                To Ureter
              </text>
            </g>

            <text x="240" y="236" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Loop of Henle (Water Concentration)
            </text>
          </svg>
        </div>

        <div className="md:col-span-4 space-y-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {(['filtration', 'reabsorption', 'secretion', 'excretion'] as const).map((st, idx) => (
              <button
                key={st}
                type="button"
                onClick={() => setActiveStage(st)}
                className={`px-2.5 py-2 text-xs font-medium rounded-lg border text-left transition-colors ${
                  activeStage === st
                    ? 'bg-teal-500/20 border-teal-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {idx + 1}. {st.charAt(0).toUpperCase() + st.slice(1)}
              </button>
            ))}
          </div>
          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-3.5">
            <div className="text-xs font-mono-data text-teal-400 mb-1">STAGE EXPLANATION</div>
            <p className="text-xs text-slate-300 leading-relaxed">{stageDescriptions[activeStage]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const OrganSimulationSwitcher: React.FC<{ organId: OrganId }> = ({ organId }) => {
  switch (organId) {
    case 'heart':
      return <HeartPumpSimulation />;
    case 'brain':
      return <BrainRegionsSimulation />;
    case 'lungs':
      return <LungBreathingSimulation />;
    case 'kidneys':
      return <KidneyFiltrationSimulation />;
  }
};
