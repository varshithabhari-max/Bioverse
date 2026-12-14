import React, { useState } from 'react';
import { Beaker, CheckCircle2, FlaskConical, Sparkles } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ARTIFICIAL_ORGANS_DATA } from '../data/artificialOrgansData';
import { TechnologyStatus } from '../data/types';

interface ArtificialOrgansSectionProps {
  selectedArtificialId: string;
  onSelectArtificial: (id: string) => void;
}

const renderStatusIndicator = (status: TechnologyStatus) => {
  if (status === 'Clinical Standard') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>Clinical Standard</span>
      </span>
    );
  }
  if (status === 'Clinical Trial / Emerging') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400">
        <FlaskConical className="w-3.5 h-3.5 shrink-0" />
        <span>Clinical Trial / Emerging</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-400">
      <Beaker className="w-3.5 h-3.5 shrink-0" />
      <span>Experimental Research</span>
    </span>
  );
};

export const ArtificialOrgansSection: React.FC<ArtificialOrgansSectionProps> = ({
  selectedArtificialId,
  onSelectArtificial,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'clinical' | 'developing'>('all');
  const [heroImgError, setHeroImgError] = useState(false);

  const filteredList = ARTIFICIAL_ORGANS_DATA.filter((item) => {
    if (statusFilter === 'clinical') return item.status === 'Clinical Standard';
    if (statusFilter === 'developing') return item.status !== 'Clinical Standard';
    return true;
  });

  const activeOrgan =
    ARTIFICIAL_ORGANS_DATA.find((o) => o.id === selectedArtificialId) ||
    filteredList[0] ||
    ARTIFICIAL_ORGANS_DATA[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Clinical vs Developing Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <p className="text-xs font-mono-data text-teal-400 tracking-wider uppercase">
            Engineering Biology · Bio-Designs & Regenerative Medicine
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Artificial Organs — Future of Medicine
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Compare living biological organs with engineered synthetic, hybrid, and bioprinted replacements—distinguishing proven clinical technologies from experimental research.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#0B1325] border border-slate-800 rounded-lg self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              statusFilter === 'all'
                ? 'bg-teal-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            All Bio-Designs
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('clinical')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              statusFilter === 'clinical'
                ? 'bg-teal-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Clinical Today
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('developing')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              statusFilter === 'developing'
                ? 'bg-teal-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Developing / Experimental
          </button>
        </div>
      </div>

      {/* Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {filteredList.map((item) => {
          const isSelected = activeOrgan.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectArtificial(item.id)}
              className={`text-left rounded-xl p-4 border transition-colors ${
                isSelected
                  ? 'bg-[#0F1B33] border-teal-400/70'
                  : 'bg-[#0B1325] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-sm font-semibold text-white">{item.name}</div>
              <div className="mt-2">{renderStatusIndicator(item.status)}</div>
            </button>
          );
        })}
      </div>

      {/* Detailed Artificial Organ Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Explanatory Column */}
        <div className="lg:col-span-7 bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800/80">
            <div>
              <div className="text-xs font-mono-data text-slate-400">
                REPLACES: {activeOrgan.naturalOrgan.toUpperCase()}
              </div>
              <h3 className="text-2xl font-bold text-white mt-0.5">{activeOrgan.name}</h3>
            </div>
            <div>{renderStatusIndicator(activeOrgan.status)}</div>
          </div>

          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-3.5 text-xs text-slate-300">
            <strong className="text-white">Clinical Readiness Note: </strong>
            {activeOrgan.statusDetail}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
              <h4 className="text-xs font-mono-data text-cyan-400 mb-1.5">NATURAL FUNCTION SUPPORTED</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeOrgan.naturalFunctionReplaced}
              </p>
            </div>
            <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
              <h4 className="text-xs font-mono-data text-teal-400 mb-1.5">WHY ARTIFICIAL ALTERNATIVES ARE NEEDED</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeOrgan.whyNeeded}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-2">How the Technology Works</h4>
            <p className="text-sm text-slate-300 leading-relaxed">{activeOrgan.howTechnologyWorks}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Current Applications</h4>
              <ul className="space-y-1.5">
                {activeOrgan.currentApplications.map((app) => (
                  <li key={app} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold" aria-hidden="true">•</span>
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Current Limitations</h4>
              <ul className="space-y-1.5">
                {activeOrgan.limitations.map((lim) => (
                  <li key={lim} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-amber-400 font-bold" aria-hidden="true">•</span>
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2 mb-2.5">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span>Future Developments</span>
            </h4>
            <ul className="space-y-1.5">
              {activeOrgan.futureDevelopments.map((fut) => (
                <li key={fut} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-violet-400 font-bold" aria-hidden="true">•</span>
                  <span>{fut}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Interactive Natural vs Artificial Comparator */}
        <div className="lg:col-span-5 space-y-6">
          {/* Visual Card */}
          <div className="bg-[#0B1325] border border-slate-800 rounded-xl overflow-hidden">
            <div className="aspect-[16/9] bg-[#060B16] relative">
              {!heroImgError ? (
                <img
                  src={
                    activeOrgan.imageUrl ||
                    '/src/assets/images/artificial_organs_bioprint_1796306089155.jpg'
                  }
                  alt={`${activeOrgan.name} bio-engineering visualization`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0F1B33] to-[#060B16]">
                  <Beaker className="w-10 h-10 text-teal-400 mb-2" />
                  <div className="text-sm font-semibold text-white">{activeOrgan.name}</div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060B16] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                <span className="text-xs font-mono-data text-slate-200">
                  BIO-DESIGN BENCHMARK
                </span>
                <span className="text-xs font-mono-data text-teal-300">
                  {activeOrgan.naturalOrgan} vs. Synthetic
                </span>
              </div>
            </div>
          </div>

          {/* Recharts Performance Comparison Chart */}
          <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-5">
            <h4 className="text-sm font-semibold text-white mb-1">
              Natural Organ vs. Artificial Alternative
            </h4>
            <p className="text-xs text-slate-400 mb-4">
              Comparative bioengineering index (0–100 scale across physiological criteria)
            </p>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={activeOrgan.comparisonRows}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 10, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} stroke="#64748B" fontSize={11} />
                  <YAxis
                    type="category"
                    dataKey="metric"
                    width={118}
                    stroke="#94A3B8"
                    fontSize={11}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B1325',
                      borderColor: '#334155',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="naturalScore" name="Natural Organ" fill="#14B8A6" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="artificialScore" name="Artificial Alternative" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Tabular Side-by-Side Comparison */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-2 font-medium">Dimension</th>
                    <th className="py-2 pr-2 font-medium text-teal-400">Natural</th>
                    <th className="py-2 font-medium text-violet-400">Artificial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {activeOrgan.comparisonRows.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-2.5 pr-2 font-medium text-white">{row.metric}</td>
                      <td className="py-2.5 pr-2 text-slate-300">{row.naturalValue}</td>
                      <td className="py-2.5 text-slate-300">{row.artificialValue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
