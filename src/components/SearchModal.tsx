import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_ANATOMY_ORGANS, SYSTEMS_META } from '../data/completeAnatomyData';
import { ORGAN_LIST } from '../data/organsData';
import { DISEASES_DATA } from '../data/diseasesData';
import { DEVICES_DATA } from '../data/devicesData';
import { ARTIFICIAL_ORGANS_DATA } from '../data/artificialOrgansData';
import { OrganId } from '../data/types';

export interface SearchSelection {
  type: 'anatomy-organ' | 'organ' | 'disease' | 'device' | 'artificial';
  id: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (selection: SearchSelection) => void;
}

interface SearchEntry {
  type: SearchSelection['type'];
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  keywords: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectResult }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const entries = useMemo<SearchEntry[]>(() => {
    const anatomyEntries: SearchEntry[] = ALL_ANATOMY_ORGANS.map((o) => {
      const sysName = SYSTEMS_META[o.system].name;
      return {
        type: 'anatomy-organ',
        id: o.id,
        title: o.name,
        subtitle: `${sysName} · ${o.beginnerSummary}`,
        categoryLabel: `3D Anatomy · ${SYSTEMS_META[o.system].shortName}`,
        keywords: `${o.name} ${sysName} ${o.beginnerSummary} ${o.location} ${o.commonDiseases.join(' ')}`.toLowerCase(),
      };
    });

    const coreOrganEntries: SearchEntry[] = ORGAN_LIST.map((o) => ({
      type: 'organ',
      id: o.id as OrganId,
      title: `${o.name} Deep Lab`,
      subtitle: `${o.system} · ${o.subStructures.map((s) => s.name).join(', ')}`,
      categoryLabel: 'Core Organ Module',
      keywords: `${o.name} ${o.system} ${o.subStructures.map((s) => s.name).join(' ')} ${o.tagline}`.toLowerCase(),
    }));

    const diseaseEntries: SearchEntry[] = DISEASES_DATA.map((d) => ({
      type: 'disease',
      id: d.id,
      title: d.name,
      subtitle: `Affects ${d.affectedOrganName} · ${d.simpleExplanation}`,
      categoryLabel: 'Disease',
      keywords: `${d.name} ${d.affectedOrganName} ${d.category} ${d.simpleExplanation}`.toLowerCase(),
    }));

    const deviceEntries: SearchEntry[] = DEVICES_DATA.map((dev) => ({
      type: 'device',
      id: dev.id,
      title: dev.name,
      subtitle: `${dev.category} · ${dev.supportsOrganOrFunction}`,
      categoryLabel: 'Biomedical Device',
      keywords: `${dev.name} ${dev.category} ${dev.supportsOrganOrFunction} ${dev.whatItIs}`.toLowerCase(),
    }));

    const artificialEntries: SearchEntry[] = ARTIFICIAL_ORGANS_DATA.map((ao) => ({
      type: 'artificial',
      id: ao.id,
      title: ao.name,
      subtitle: `${ao.status} · Replaces ${ao.naturalOrgan}`,
      categoryLabel: 'Artificial Organ',
      keywords: `${ao.name} ${ao.naturalOrgan} ${ao.status} ${ao.naturalFunctionReplaced}`.toLowerCase(),
    }));

    return [
      ...anatomyEntries,
      ...coreOrganEntries,
      ...diseaseEntries,
      ...deviceEntries,
      ...artificialEntries,
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 12);
    return entries.filter((item) => item.keywords.includes(q));
  }, [query, entries]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search BioVerse topics"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#0B1325] border border-slate-700 rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any of 73 organs, 10 systems, diseases, devices, or artificial organs..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto divide-y divide-slate-800/60">
          {results.length === 0 ? (
            <div className="py-10 px-6 text-center text-sm text-slate-400">
              No matching topics found for "{query}". Try "Liver", "Endocrine", "Femur", "Thyroid", "Epilepsy", or "Pacemaker".
            </div>
          ) : (
            results.map((item) => (
              <button
                key={`${item.type}-${item.id}`}
                type="button"
                onClick={() => {
                  onSelectResult({ type: item.type, id: item.id });
                  onClose();
                }}
                className="w-full text-left px-4 py-3.5 hover:bg-slate-900/90 transition-colors flex items-center justify-between gap-4 group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-mono-data text-cyan-400">
                    <span>{item.categoryLabel}</span>
                  </div>
                  <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors truncate mt-0.5">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-400 truncate mt-0.5">{item.subtitle}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
