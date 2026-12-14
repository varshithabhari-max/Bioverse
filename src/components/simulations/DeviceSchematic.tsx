import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { DeviceInfo } from '../../data/types';

interface DeviceSchematicProps {
  diagramType: DeviceInfo['diagramType'];
  deviceName: string;
}

export const DeviceSchematic: React.FC<DeviceSchematicProps> = ({ diagramType, deviceName }) => {
  const [active, setActive] = useState(true);

  const flowClass = active ? 'animate-bio-flow' : '';

  return (
    <div className="bg-[#060B16] border border-slate-800 rounded-xl p-4">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div>
          <div className="text-[11px] font-mono-data text-cyan-400">WORKING PRINCIPLE SCHEMATIC</div>
          <div className="text-sm font-semibold text-white">{deviceName} Signal & Flow Loop</div>
        </div>
        <button
          type="button"
          onClick={() => setActive((v) => !v)}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white flex items-center gap-1.5 transition-colors"
        >
          {active ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{active ? 'Pause' : 'Simulate'}</span>
        </button>
      </div>

      <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label={`${deviceName} interactive schematic`}>
        {/* Background Technical Grid */}
        <defs>
          <pattern id={`grid-${diagramType}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1E293B" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="460" height="190" rx="8" fill={`url(#grid-${diagramType})`} />

        {(diagramType === 'pacemaker' || diagramType === 'dbs' || diagramType === 'bci') && (
          <>
            {/* Pulse Generator / Processor */}
            <rect x="28" y="54" width="112" height="82" rx="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            <text x="84" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600">
              {diagramType === 'pacemaker'
                ? 'Titanium IPG'
                : diagramType === 'dbs'
                ? 'Neurostimulator'
                : 'Neural Decoder'}
            </text>
            <text x="84" y="106" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              {diagramType === 'pacemaker' ? '60-80 BPM Logic' : diagramType === 'dbs' ? '130 Hz Pulse' : 'Spike Decoding'}
            </text>

            {/* Insulated Lead / Signal Cable */}
            <path
              d="M140 95 C195 95 215 62 270 62"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="4"
              className={flowClass}
            />
            <path
              d="M270 128 C215 128 195 95 140 95"
              fill="none"
              stroke="#A78BFA"
              strokeWidth="3"
              className={flowClass}
            />

            {/* Target Organ Tissue */}
            <ellipse cx="348" cy="95" rx="74" ry="52" fill="#1E1B4B" fillOpacity="0.65" stroke="#8B5CF6" strokeWidth="2" />
            <circle cx="282" cy="64" r="6" fill="#22D3EE" />
            <circle cx="282" cy="126" r="6" fill="#A78BFA" />
            <text x="352" y="92" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600">
              {diagramType === 'pacemaker'
                ? 'Myocardium (SA/RV)'
                : diagramType === 'dbs'
                ? 'Basal Ganglia'
                : 'Motor Cortex'}
            </text>
            <text x="352" y="110" textAnchor="middle" fill="#C4B5FD" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              {diagramType === 'bci' ? 'Intent -> Command' : 'Sense & Modulate'}
            </text>
          </>
        )}

        {(diagramType === 'artificial-heart' || diagramType === 'vad') && (
          <>
            <rect x="26" y="56" width="98" height="78" rx="10" fill="#0F172A" stroke="#F43F5E" strokeWidth="1.8" />
            <text x="75" y="90" textAnchor="middle" fill="#FDA4AF" fontSize="10.5" fontWeight="600">
              Venous / LV
            </text>
            <text x="75" y="108" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              Blood Inflow
            </text>

            <path d="M124 95 L182 95" stroke="#38BDF8" strokeWidth="6" strokeOpacity="0.35" />
            <path d="M124 95 L182 95" stroke="#38BDF8" strokeWidth="3" className={flowClass} />

            {/* Mechanical Pump Housing */}
            <circle cx="230" cy="95" r="46" fill="#1E293B" stroke="#22D3EE" strokeWidth="2.5" />
            <circle cx="230" cy="95" r="22" fill="#0E7490" fillOpacity="0.6" stroke="#67E8F9" strokeWidth="1.5" />
            <text x="230" y="99" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
              {diagramType === 'vad' ? 'Mag-Lev' : 'TAH Pump'}
            </text>

            <path d="M276 95 L336 95" stroke="#E11D48" strokeWidth="6" strokeOpacity="0.4" />
            <path d="M276 95 L336 95" stroke="#FB7185" strokeWidth="3" className={flowClass} />

            <rect x="336" y="56" width="98" height="78" rx="10" fill="#0F172A" stroke="#F43F5E" strokeWidth="1.8" />
            <text x="385" y="90" textAnchor="middle" fill="#FFF1F2" fontSize="10.5" fontWeight="600">
              Aorta Output
            </text>
            <text x="385" y="108" textAnchor="middle" fill="#FDA4AF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              5–9.5 L/min
            </text>
          </>
        )}

        {diagramType === 'dialysis' && (
          <>
            <rect x="24" y="48" width="96" height="94" rx="10" fill="#0F172A" stroke="#F43F5E" strokeWidth="1.8" />
            <text x="72" y="88" textAnchor="middle" fill="#FDA4AF" fontSize="10.5" fontWeight="600">
              Patient Blood
            </text>
            <text x="72" y="106" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              Urea + K+ High
            </text>

            <path d="M120 74 L175 74" stroke="#FB7185" strokeWidth="3" className={flowClass} />
            <path d="M175 118 L120 118" stroke="#2DD4BF" strokeWidth="3" className={flowClass} />

            {/* Hollow Fiber Dialyzer */}
            <rect x="175" y="38" width="124" height="114" rx="14" fill="#083344" stroke="#14B8A6" strokeWidth="2" />
            {[56, 74, 92, 110, 128].map((y) => (
              <line key={y} x1="186" y1={y} x2="288" y2={y} stroke="#5EEAD4" strokeWidth="1.5" strokeOpacity="0.65" />
            ))}
            <text x="237" y="168" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Counter-Current Hollow Fibers
            </text>

            <path d="M299 74 L350 74" stroke="#22D3EE" strokeWidth="3" className={flowClass} />
            <path d="M350 118 L299 118" stroke="#F59E0B" strokeWidth="3" className={flowClass} />

            <rect x="350" y="48" width="88" height="94" rx="10" fill="#0F172A" stroke="#14B8A6" strokeWidth="1.8" />
            <text x="394" y="88" textAnchor="middle" fill="#CCFBF1" fontSize="10.5" fontWeight="600">
              Dialysate
            </text>
            <text x="394" y="106" textAnchor="middle" fill="#FCD34D" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              Waste Out
            </text>
          </>
        )}

        {(diagramType === 'ventilator' || diagramType === 'oxygen-concentrator') && (
          <>
            <rect x="26" y="50" width="118" height="90" rx="10" fill="#0F172A" stroke="#06B6D4" strokeWidth="2" />
            <text x="85" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600">
              {diagramType === 'ventilator' ? 'O2 / Air Blender' : 'Zeolite Sieve'}
            </text>
            <text x="85" y="106" textAnchor="middle" fill="#22D3EE" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              {diagramType === 'ventilator' ? 'PEEP + Pressure' : 'N2 Adsorbed -> 93% O2'}
            </text>

            <path d="M144 82 L262 82" stroke="#22D3EE" strokeWidth="4" className={flowClass} />
            <path d="M262 114 L144 114" stroke="#F59E0B" strokeWidth="3" className={flowClass} />

            <rect x="262" y="46" width="166" height="98" rx="16" fill="#083344" stroke="#38BDF8" strokeWidth="2" />
            <text x="345" y="88" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="600">
              Alveolar Gas Delivery
            </text>
            <text x="345" y="108" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              {diagramType === 'ventilator' ? 'Supports Ventilation' : 'Enriches Inspired O2'}
            </text>
          </>
        )}

        {(diagramType === 'cochlear' || diagramType === 'prosthetic') && (
          <>
            <rect x="26" y="52" width="114" height="86" rx="10" fill="#0F172A" stroke="#8B5CF6" strokeWidth="2" />
            <text x="83" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600">
              {diagramType === 'cochlear' ? 'Sound Mic + DSP' : 'sEMG Muscle Sensor'}
            </text>
            <text x="83" y="106" textAnchor="middle" fill="#C4B5FD" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              {diagramType === 'cochlear' ? 'Frequency Bands' : '10-500 uV Signal'}
            </text>

            <path d="M140 95 L268 95" stroke="#38BDF8" strokeWidth="3.5" className={flowClass} />
            <text x="204" y="80" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              {diagramType === 'cochlear' ? 'RF Wireless Coil' : 'Pattern Classifier'}
            </text>

            <rect x="268" y="48" width="162" height="94" rx="14" fill="#1E1B4B" fillOpacity="0.65" stroke="#22D3EE" strokeWidth="2" />
            <text x="349" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
              {diagramType === 'cochlear' ? '24-Ch Cochlear Array' : 'Servo Bionic Actuators'}
            </text>
            <text x="349" y="108" textAnchor="middle" fill="#67E8F9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              {diagramType === 'cochlear' ? 'Auditory Nerve Pulse' : 'Precision Grip / Gait'}
            </text>
          </>
        )}
      </svg>
    </div>
  );
};
