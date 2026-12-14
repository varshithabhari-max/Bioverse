import React from 'react';
import { ANATOMY_ORGAN_MAP, SYSTEMS_META } from '../data/completeAnatomyData';
import { SexMode, SystemId } from '../data/types';

interface HumanBodySvgFallbackProps {
  selectedOrganId: string;
  onSelectOrgan: (organId: string) => void;
  activeSystem: SystemId;
  sexMode: SexMode;
  hiddenOrgans: Set<string>;
  exploded: number;
}

interface SvgHotspot {
  id: string;
  label: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  system: Exclude<SystemId, 'all'>;
  sex?: SexMode;
}

const SVG_HOTSPOTS: SvgHotspot[] = [
  { id: 'brain', label: 'Brain', cx: 210, cy: 66, rx: 32, ry: 24, system: 'nervous' },
  { id: 'skull', label: 'Skull', cx: 210, cy: 68, rx: 38, ry: 30, system: 'skeletal' },
  { id: 'nasal-cavity', label: 'Nasal Cavity', cx: 210, cy: 84, rx: 10, ry: 8, system: 'respiratory' },
  { id: 'mouth', label: 'Mouth', cx: 210, cy: 102, rx: 14, ry: 7, system: 'digestive' },
  { id: 'thyroid', label: 'Thyroid', cx: 210, cy: 132, rx: 14, ry: 9, system: 'endocrine' },
  { id: 'trachea', label: 'Trachea', cx: 210, cy: 152, rx: 7, ry: 18, system: 'respiratory' },
  { id: 'lungs', label: 'Lungs', cx: 210, cy: 205, rx: 58, ry: 44, system: 'respiratory' },
  { id: 'heart', label: 'Heart', cx: 218, cy: 210, rx: 22, ry: 25, system: 'cardiovascular' },
  { id: 'liver', label: 'Liver', cx: 178, cy: 268, rx: 32, ry: 18, system: 'digestive' },
  { id: 'stomach', label: 'Stomach', cx: 236, cy: 274, rx: 24, ry: 20, system: 'digestive' },
  { id: 'kidneys', label: 'Kidneys', cx: 210, cy: 294, rx: 46, ry: 18, system: 'urinary' },
  { id: 'pancreas', label: 'Pancreas', cx: 216, cy: 292, rx: 26, ry: 9, system: 'digestive' },
  { id: 'small-intestine', label: 'Small Intestine', cx: 210, cy: 332, rx: 30, ry: 24, system: 'digestive' },
  { id: 'large-intestine', label: 'Large Intestine', cx: 210, cy: 332, rx: 46, ry: 34, system: 'digestive' },
  { id: 'bladder', label: 'Bladder', cx: 210, cy: 382, rx: 16, ry: 14, system: 'urinary' },
  { id: 'uterus', label: 'Uterus', cx: 210, cy: 374, rx: 14, ry: 16, system: 'reproductive', sex: 'female' },
  { id: 'ovaries', label: 'Ovaries', cx: 210, cy: 368, rx: 32, ry: 8, system: 'reproductive', sex: 'female' },
  { id: 'prostate', label: 'Prostate', cx: 210, cy: 394, rx: 11, ry: 9, system: 'reproductive', sex: 'male' },
  { id: 'testes', label: 'Testes', cx: 210, cy: 416, rx: 14, ry: 10, system: 'reproductive', sex: 'male' },
  { id: 'biceps', label: 'Biceps', cx: 112, cy: 224, rx: 14, ry: 30, system: 'muscular' },
  { id: 'quadriceps', label: 'Quadriceps', cx: 174, cy: 465, rx: 18, ry: 44, system: 'muscular' },
  { id: 'femur', label: 'Femur', cx: 246, cy: 465, rx: 12, ry: 46, system: 'skeletal' },
  { id: 'skin', label: 'Skin', cx: 312, cy: 255, rx: 14, ry: 30, system: 'integumentary' },
];

export const HumanBodySvgFallback: React.FC<HumanBodySvgFallbackProps> = ({
  selectedOrganId,
  onSelectOrgan,
  activeSystem,
  sexMode,
  hiddenOrgans,
  exploded,
}) => {
  const activeData = ANATOMY_ORGAN_MAP[selectedOrganId];
  const visibleSpots = SVG_HOTSPOTS.filter(
    (s) => (!s.sex || s.sex === sexMode) && !hiddenOrgans.has(s.id)
  );

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#070D1B] select-none overflow-hidden p-4">
      <svg
        viewBox="0 0 420 560"
        className="w-full h-full max-h-[530px] max-w-[420px]"
        role="img"
        aria-label="Interactive 2D Complete Human Body Anatomy Schematic"
      >
        <defs>
          <radialGradient id="bodyGlow2d" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#060B16" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="420" height="560" fill="url(#bodyGlow2d)" />

        {/* Full Body Anatomical Silhouette */}
        <path
          d="M210 26 C238 26 254 46 254 74 C254 96 244 114 230 122 L230 144 C272 152 316 172 328 216 L346 334 L318 338 L302 238 L286 382 L276 534 L236 534 L224 410 L210 402 L196 410 L184 534 L144 534 L134 382 L118 238 L102 338 L74 334 L92 216 C104 172 148 152 190 144 L190 122 C176 114 166 96 166 74 C166 46 182 26 210 26 Z"
          fill="#0F1B33"
          fillOpacity="0.58"
          stroke="#1E3A5F"
          strokeWidth="1.5"
        />

        {/* Spine + Aorta guide */}
        <line x1="210" y1="110" x2="210" y2="395" stroke="#334155" strokeWidth="3" strokeDasharray="4 4" />
        <line x1="214" y1="210" x2="214" y2="380" stroke="#F43F5E" strokeOpacity="0.45" strokeWidth="3" />

        {/* Interactive Organ Regions */}
        {visibleSpots.map((spot) => {
          const isSelected = selectedOrganId === spot.id;
          const isSystemMatch = activeSystem === 'all' || activeSystem === spot.system;
          const color = SYSTEMS_META[spot.system].accentHex;
          const dx = spot.cx < 210 ? -exploded * 14 : spot.cx > 210 ? exploded * 14 : 0;
          const dy = spot.cy < 200 ? -exploded * 8 : exploded * 6;

          return (
            <g
              key={spot.id}
              onClick={() => onSelectOrgan(spot.id)}
              transform={`translate(${dx}, ${dy})`}
              className="cursor-pointer transition-opacity duration-200"
              opacity={isSelected ? 1 : isSystemMatch ? 0.78 : 0.18}
            >
              <title>{spot.label}</title>
              <ellipse
                cx={spot.cx}
                cy={spot.cy}
                rx={spot.rx}
                ry={spot.ry}
                fill={color}
                fillOpacity={isSelected ? 0.65 : 0.34}
                stroke={isSelected ? '#FFFFFF' : color}
                strokeWidth={isSelected ? 2.4 : 1.3}
              />
              {isSelected && (
                <text
                  x={spot.cx}
                  y={spot.cy + 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="700"
                  className="pointer-events-none"
                >
                  {spot.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div className="mt-2 text-xs text-slate-400 font-mono-data text-center">
        2D Schematic Fallback ({sexMode === 'male' ? 'Male' : 'Female'}) · Active:{' '}
        <span className="text-cyan-300">{activeData?.name ?? selectedOrganId}</span>
      </div>
    </div>
  );
};
