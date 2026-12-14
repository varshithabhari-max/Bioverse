import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  BrainRegionsSimulation,
  HeartPumpSimulation,
  KidneyFiltrationSimulation,
  LungBreathingSimulation,
} from './OrganSimulations';

/* -------------------------------------------------------------------------- */
/* 5. DIGESTIVE TRACT FOOD MOVEMENT & PERISTALSIS                             */
/* -------------------------------------------------------------------------- */
const DIGESTIVE_STATIONS = [
  { name: 'Mouth', pH: '6.8', process: 'Chewing breaks down solids; salivary amylase starts starch digestion.' },
  { name: 'Esophagus', pH: '7.0', process: 'Rhythmic peristalsis waves push the lubricated bolus down in ~6 seconds.' },
  { name: 'Stomach', pH: '1.8', process: 'Hydrochloric acid and pepsin churn food into semi-liquid chyme.' },
  { name: 'Small Intestine', pH: '7.4', process: 'Pancreatic enzymes & bile digest fats/proteins; villi absorb ~90% of nutrients.' },
  { name: 'Large Intestine', pH: '6.5', process: 'Colon reclaims water and electrolytes while gut microbes synthesize Vitamin K.' },
  { name: 'Rectum', pH: '6.8', process: 'Compacted residue is stored briefly before controlled elimination.' },
];

export const DigestivePeristalsisSimulation: React.FC = () => {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0); // 0..1

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((p) => (p + dt * 0.14 * speed) % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const stationIdx = Math.min(5, Math.floor(progress * 6));
  const station = DIGESTIVE_STATIONS[stationIdx];

  // Interpolate food bolus path coordinates along SVG tract
  const getBolusPos = (t: number): [number, number] => {
    if (t < 0.14) {
      const u = t / 0.14;
      return [110 + u * 60, 44];
    }
    if (t < 0.32) {
      const u = (t - 0.14) / 0.18;
      return [170, 44 + u * 64];
    }
    if (t < 0.5) {
      const u = (t - 0.32) / 0.18;
      return [170 + u * 55, 108 + Math.sin(u * Math.PI) * 24];
    }
    if (t < 0.72) {
      const u = (t - 0.5) / 0.22;
      return [225 - Math.sin(u * Math.PI * 3) * 35, 134 + u * 66];
    }
    if (t < 0.9) {
      const u = (t - 0.72) / 0.18;
      return [145 + u * 130, 200 - Math.sin(u * Math.PI) * 34];
    }
    const u = (t - 0.9) / 0.1;
    return [275 - u * 45, 200 + u * 36];
  };

  const [bx, by] = getBolusPos(progress);

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">Digestive Peristalsis & Nutrient Absorption Simulator</h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Track bolus movement, muscular peristalsis waves, and local pH across the GI tract.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <span>Speed:</span>
            <input
              type="range"
              min={0.5}
              max={2.5}
              step={0.25}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-20 accent-amber-400 cursor-pointer"
            />
            <span className="font-mono-data text-amber-300 w-9">{speed}x</span>
          </label>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 bg-[#060B16] border border-slate-800 rounded-lg p-3">
          <svg viewBox="0 0 380 250" className="w-full h-auto" role="img" aria-label="Digestive Tract Food Movement">
            {/* Mouth -> Esophagus */}
            <path d="M90 44 L170 44 L170 108" fill="none" stroke="#F59E0B" strokeWidth="14" strokeOpacity="0.3" strokeLinecap="round" />
            <path d="M90 44 L170 44 L170 108" fill="none" stroke="#FBBF24" strokeWidth="3" className={playing ? 'animate-bio-flow' : ''} />
            {/* Stomach */}
            <ellipse cx="205" cy="116" rx="34" ry="22" fill="#92400E" fillOpacity="0.55" stroke="#F59E0B" strokeWidth="2" />
            {/* Small Intestine Coils */}
            <path
              d="M220 138 C170 148 250 162 195 174 C160 184 250 194 210 202"
              fill="none"
              stroke="#FB923C"
              strokeWidth="12"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            {/* Large Intestine Arch */}
            <path
              d="M145 204 L145 154 L275 154 L275 204 L230 234"
              fill="none"
              stroke="#D97706"
              strokeWidth="16"
              strokeOpacity="0.35"
              strokeLinecap="round"
            />
            {/* Moving Food Bolus */}
            <circle cx={bx} cy={by} r="9" fill="#34D399" stroke="#FFFFFF" strokeWidth="2" />

            {/* Labels */}
            <text x="64" y="34" fill="#FDE68A" fontSize="10" fontFamily="IBM Plex Mono, monospace">Mouth</text>
            <text x="182" y="76" fill="#FDE68A" fontSize="10" fontFamily="IBM Plex Mono, monospace">Esophagus</text>
            <text x="248" y="114" fill="#FCD34D" fontSize="10" fontFamily="IBM Plex Mono, monospace">Stomach</text>
            <text x="115" y="182" textAnchor="end" fill="#FDBA74" fontSize="10" fontFamily="IBM Plex Mono, monospace">Colon</text>
            <text x="284" y="236" fill="#FDE68A" fontSize="10" fontFamily="IBM Plex Mono, monospace">Rectum</text>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3">
          <div className="grid grid-cols-3 gap-1.5">
            {DIGESTIVE_STATIONS.map((st, idx) => (
              <button
                key={st.name}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setProgress((idx + 0.3) / 6);
                }}
                className={`px-2 py-1.5 text-[11px] rounded-md border transition-colors truncate ${
                  stationIdx === idx
                    ? 'bg-amber-500/20 border-amber-400 text-white font-semibold'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {st.name}
              </button>
            ))}
          </div>

          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-white">{station.name}</span>
              <span className="text-xs font-mono-data text-amber-400">Local pH {station.pH}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{station.process}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. NERVE SIGNAL TRANSMISSION (SALTATORY ACTION POTENTIAL + SYNAPSE)        */
/* -------------------------------------------------------------------------- */
export const NerveSignalSimulation: React.FC = () => {
  const [voltage, setVoltage] = useState(40); // mV stimulus
  const [playing, setPlaying] = useState(true);
  const [pulseX, setPulseX] = useState(40);

  const aboveThreshold = voltage >= 15; // -70mV + 15mV = -55mV threshold

  useEffect(() => {
    if (!playing || !aboveThreshold) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPulseX((x) => {
        const next = x + dt * (110 + voltage * 2.5);
        return next > 395 ? 40 : next;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, aboveThreshold, voltage]);

  const atSynapse = pulseX > 310;

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">Action Potential & Synaptic Transmission</h4>
          <p className="text-xs text-slate-400 mt-0.5">
            {aboveThreshold
              ? 'Threshold (-55 mV) reached: Na+ influx fires all-or-none saltatory impulse across myelin nodes.'
              : 'Sub-threshold stimulus: Increase voltage above +15 mV depolarizing step to trigger action potential.'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <span>Stimulus:</span>
            <input
              type="range"
              min={5}
              max={60}
              value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              className="w-24 accent-violet-400 cursor-pointer"
            />
            <span className="font-mono-data text-violet-300 w-14">+{voltage} mV</span>
          </label>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      <div className="bg-[#060B16] border border-slate-800 rounded-lg p-3">
        <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label="Neuron Axon and Synapse Transmission">
          {/* Soma Cell Body */}
          <circle cx="52" cy="95" r="28" fill="#4C1D95" stroke="#A78BFA" strokeWidth="2" />
          <text x="52" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">Soma</text>

          {/* Axon Core */}
          <line x1="80" y1="95" x2="315" y2="95" stroke="#DDD6FE" strokeWidth="6" />

          {/* Myelin Sheath Segments (Nodes of Ranvier gaps between them) */}
          {[96, 154, 212, 268].map((mx) => (
            <rect key={mx} x={mx} y="82" width="46" height="26" rx="10" fill="#0E7490" stroke="#22D3EE" strokeWidth="1.4" />
          ))}

          {/* Synaptic Terminal & Cleft */}
          <circle cx="330" cy="95" r="18" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="2" />
          {/* Neurotransmitter Vesicles */}
          {atSynapse &&
            [82, 95, 108].map((vy) => (
              <circle key={vy} cx="356" cy={vy} r="3.5" fill="#FACC15" />
            ))}
          {/* Post-synaptic Dendrite */}
          <path d="M372 60 C364 80 364 110 372 130 L430 130 L430 60 Z" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="400" y="98" textAnchor="middle" fill="#E0F2FE" fontSize="10" fontWeight="600">Target</text>

          {/* Moving Action Potential Impulse */}
          {aboveThreshold && (
            <circle cx={Math.min(330, pulseX)} cy="95" r="9" fill="#FACC15" stroke="#FFFFFF" strokeWidth="2" />
          )}

          <text x="195" y="140" textAnchor="middle" fill="#67E8F9" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Myelin Sheaths + Nodes of Ranvier (up to 120 m/s)
          </text>
          <text x="352" y="162" textAnchor="middle" fill="#FDE047" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Synapse ({atSynapse ? 'Neurotransmitter Release!' : 'Waiting for impulse'})
          </text>
        </svg>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. MUSCLE CONTRACTION & RELAXATION + JOINT MOVEMENT SIMULATORS             */
/* -------------------------------------------------------------------------- */
export const MuscleContractionSimulation: React.FC = () => {
  const [flexion, setFlexion] = useState(55); // 0 (extended) to 100 (flexed)
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const t = (now - t0) / 1000;
      setFlexion(Math.round((Math.sin(t * 1.6) * 0.5 + 0.5) * 100));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [autoPlay]);

  const elbowDeg = 165 - (flexion / 100) * 115; // 165 deg (straight) -> 50 deg (curled)
  const rad = ((180 - elbowDeg) * Math.PI) / 180;
  const forearmX = 165 + Math.cos(rad) * 115;
  const forearmY = 175 - Math.sin(rad) * 115;

  const bicepThick = 14 + (flexion / 100) * 13;
  const tricepThick = 24 - (flexion / 100) * 10;
  const sarcomereOverlap = (flexion / 100) * 26;

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">Antagonistic Muscle Contraction & Sarcomere Mechanics</h4>
          <p className="text-xs text-slate-400 mt-0.5">
            {flexion > 55
              ? 'Flexion: Biceps contracts (shortens & thickens) while opposing Triceps relaxes.'
              : 'Extension: Triceps contracts while Biceps relaxes to straighten the forearm.'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <span>Curl Angle:</span>
            <input
              type="range"
              min={0}
              max={100}
              value={flexion}
              onChange={(e) => {
                setAutoPlay(false);
                setFlexion(Number(e.target.value));
              }}
              className="w-24 accent-rose-500 cursor-pointer"
            />
            <span className="font-mono-data text-rose-300 w-12">{Math.round(elbowDeg)}°</span>
          </label>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5"
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoPlay ? 'Pause' : 'Animate'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Left: Arm Antagonistic Pair */}
        <div className="md:col-span-6 bg-[#060B16] border border-slate-800 rounded-lg p-3">
          <svg viewBox="0 0 320 220" className="w-full h-auto" role="img" aria-label="Biceps and Triceps Contraction">
            {/* Humerus Bone */}
            <line x1="72" y1="60" x2="165" y2="175" stroke="#E2E8F0" strokeWidth="12" strokeLinecap="round" />
            {/* Forearm Radius/Ulna */}
            <line x1="165" y1="175" x2={forearmX} y2={forearmY} stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
            {/* Biceps (Anterior) */}
            <ellipse
              cx="128"
              cy="104"
              rx="42"
              ry={bicepThick}
              transform="rotate(50 128 104)"
              fill="#EF4444"
              fillOpacity="0.82"
              stroke="#FCA5A5"
              strokeWidth="1.5"
            />
            {/* Triceps (Posterior) */}
            <ellipse
              cx="104"
              cy="128"
              rx="40"
              ry={tricepThick}
              transform="rotate(50 104 128)"
              fill="#991B1B"
              fillOpacity="0.82"
              stroke="#F87171"
              strokeWidth="1.5"
            />
            <circle cx="165" cy="175" r="9" fill="#38BDF8" />
            <text x="150" y="50" fill="#FCA5A5" fontSize="10.5" fontWeight="600">Biceps (Flexor)</text>
            <text x="30" y="156" fill="#F87171" fontSize="10.5" fontWeight="600">Triceps</text>
          </svg>
        </div>

        {/* Right: Sliding Filament Sarcomere Inset */}
        <div className="md:col-span-6 bg-[#060B16] border border-slate-800 rounded-lg p-3">
          <svg viewBox="0 0 320 220" className="w-full h-auto" role="img" aria-label="Sarcomere Actin and Myosin Sliding Filaments">
            <text x="16" y="22" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              MICROSCOPIC SARCOMERE (SLIDING FILAMENTS)
            </text>
            {/* Z-Discs */}
            <line x1={38 + sarcomereOverlap} y1="54" x2={38 + sarcomereOverlap} y2="176" stroke="#38BDF8" strokeWidth="5" />
            <line x1={282 - sarcomereOverlap} y1="54" x2={282 - sarcomereOverlap} y2="176" stroke="#38BDF8" strokeWidth="5" />

            {/* Thin Actin Filaments */}
            {[74, 114, 154].map((y) => (
              <g key={y}>
                <line x1={38 + sarcomereOverlap} y1={y} x2={136 + sarcomereOverlap} y2={y} stroke="#22D3EE" strokeWidth="3.5" />
                <line x1={184 - sarcomereOverlap} y1={y} x2={282 - sarcomereOverlap} y2={y} stroke="#22D3EE" strokeWidth="3.5" />
              </g>
            ))}

            {/* Thick Myosin Central Filaments */}
            {[94, 134].map((y) => (
              <line key={y} x1="95" y1={y} x2="225" y2={y} stroke="#F43F5E" strokeWidth="7" strokeLinecap="round" />
            ))}

            <text x="160" y="198" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Actin slides inward over Myosin ({flexion}% contracted)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export const JointMovementSimulation: React.FC = () => {
  const [jointType, setJointType] = useState<'hinge' | 'ball'>('hinge');
  const [angle, setAngle] = useState(35); // degrees flexion/abduction
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const t = (now - t0) / 1000;
      setAngle(Math.round((Math.sin(t * 1.4) * 0.5 + 0.5) * 95));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [autoPlay]);

  const rad = (angle * Math.PI) / 180;
  const lowerX = 160 + Math.sin(rad) * 105;
  const lowerY = 105 + Math.cos(rad) * 105;

  return (
    <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-white">Synovial Joint Biomechanics & Cartilage Simulator</h4>
          <p className="text-xs text-slate-400 mt-0.5">
            {jointType === 'hinge'
              ? 'Hinge Joint (Knee/Elbow): Smooth 1-axis flexion/extension cushioned by meniscus & synovial fluid.'
              : 'Ball-and-Socket Joint (Hip/Shoulder): Multi-axis 3D rotation inside a cartilage-lined socket.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() => setJointType('hinge')}
              className={`px-2.5 py-1 text-xs rounded ${
                jointType === 'hinge' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-300'
              }`}
            >
              Knee Hinge
            </button>
            <button
              type="button"
              onClick={() => setJointType('ball')}
              className={`px-2.5 py-1 text-xs rounded ${
                jointType === 'ball' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-300'
              }`}
            >
              Hip Ball-Socket
            </button>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="range"
              min={0}
              max={110}
              value={angle}
              onChange={(e) => {
                setAutoPlay(false);
                setAngle(Number(e.target.value));
              }}
              className="w-20 accent-cyan-400 cursor-pointer"
            />
            <span className="font-mono-data text-cyan-300 w-10">{angle}°</span>
          </label>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5"
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoPlay ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      <div className="bg-[#060B16] border border-slate-800 rounded-lg p-3">
        <svg viewBox="0 0 420 220" className="w-full h-auto" role="img" aria-label="Joint Articulation Diagram">
          {jointType === 'hinge' ? (
            <>
              <line x1="160" y1="24" x2="160" y2="96" stroke="#E2E8F0" strokeWidth="18" strokeLinecap="round" />
              {/* Synovial Capsule + Articular Cartilage */}
              <circle cx="160" cy="105" r="22" fill="#0E7490" fillOpacity="0.35" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="160" y1="105" x2={lowerX} y2={lowerY} stroke="#CBD5E1" strokeWidth="16" strokeLinecap="round" />
              <circle cx="160" cy="105" r="10" fill="#38BDF8" />
            </>
          ) : (
            <>
              {/* Pelvic Socket Cup */}
              <path d="M126 88 A34 34 0 0 1 194 88" fill="none" stroke="#E2E8F0" strokeWidth="14" strokeLinecap="round" />
              <path d="M134 90 A26 26 0 0 1 186 90" fill="none" stroke="#22D3EE" strokeWidth="4" />
              {/* Femoral Ball Head + Shaft */}
              <circle cx="160" cy="105" r="18" fill="#E2E8F0" stroke="#38BDF8" strokeWidth="2" />
              <line x1="160" y1="105" x2={lowerX} y2={lowerY} stroke="#CBD5E1" strokeWidth="15" strokeLinecap="round" />
            </>
          )}
          <text x="270" y="64" fill="#67E8F9" fontSize="11" fontWeight="600">Articular Cartilage & Synovial Fluid</text>
          <text x="270" y="84" fill="#94A3B8" fontSize="10">Friction coefficient ~0.002 (10x slicker than ice)</text>
          <text x="270" y="106" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Range Angle: {angle}°
          </text>
        </svg>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* UNIFIED PHYSIOLOGICAL ANIMATIONS LAB (ALL 7 ANIMATIONS)                    */
/* -------------------------------------------------------------------------- */
export type AnimationTopicId =
  | 'heart'
  | 'lungs'
  | 'digestive'
  | 'kidneys'
  | 'nerve'
  | 'muscle'
  | 'joint';

const ANIMATION_TABS: { id: AnimationTopicId; label: string }[] = [
  { id: 'heart', label: 'Heart & Blood Flow' },
  { id: 'lungs', label: 'Lung Breathing' },
  { id: 'digestive', label: 'Digestive Tract' },
  { id: 'kidneys', label: 'Kidney Filtration' },
  { id: 'nerve', label: 'Nerve Signals' },
  { id: 'muscle', label: 'Muscle Contraction' },
  { id: 'joint', label: 'Joint Movement' },
];

export const PhysiologyAnimationsLab: React.FC<{ initialTab?: AnimationTopicId }> = ({
  initialTab = 'heart',
}) => {
  const [tab, setTab] = useState<AnimationTopicId>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono-data text-cyan-400 uppercase tracking-wider">
            Interactive Physiology Simulations
          </p>
          <h3 className="text-xl font-bold text-white mt-0.5">
            How Body Systems Work in Motion
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0B1325] border border-slate-800 rounded-lg">
          {ANIMATION_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                tab === t.id
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'heart' && <HeartPumpSimulation />}
      {tab === 'lungs' && <LungBreathingSimulation />}
      {tab === 'digestive' && <DigestivePeristalsisSimulation />}
      {tab === 'kidneys' && <KidneyFiltrationSimulation />}
      {tab === 'nerve' && (
        <div className="space-y-4">
          <NerveSignalSimulation />
          <BrainRegionsSimulation />
        </div>
      )}
      {tab === 'muscle' && <MuscleContractionSimulation />}
      {tab === 'joint' && <JointMovementSimulation />}
    </div>
  );
};
