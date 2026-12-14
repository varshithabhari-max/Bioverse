import React, { useState } from 'react';
import { ArrowRight, Cpu, Layers, Wrench } from 'lucide-react';
import { DEVICES_DATA } from '../data/devicesData';
import { DeviceCategory, OrganId } from '../data/types';
import { DeviceSchematic } from './simulations/DeviceSchematic';

interface BiomedicalDevicesSectionProps {
  selectedDeviceId: string;
  onSelectDevice: (deviceId: string) => void;
  onNavigateOrgan: (organId: OrganId) => void;
}

const CATEGORIES: ('All' | DeviceCategory)[] = [
  'All',
  'Cardiovascular',
  'Neurological',
  'Respiratory',
  'Renal',
  'Sensory & Motor',
];

export const BiomedicalDevicesSection: React.FC<BiomedicalDevicesSectionProps> = ({
  selectedDeviceId,
  onSelectDevice,
  onNavigateOrgan,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | DeviceCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredDevices =
    categoryFilter === 'All'
      ? DEVICES_DATA
      : DEVICES_DATA.filter((d) => d.category === categoryFilter);

  const activeDevice =
    DEVICES_DATA.find((d) => d.id === selectedDeviceId) || filteredDevices[0] || DEVICES_DATA[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <p className="text-xs font-mono-data text-cyan-400 tracking-wider uppercase">
            Engineering Biology · Bio-Designs & Instrumentation
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Biomedical Technologies
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Explore how engineered devices sense biological signals, replace mechanical functions, and restore organ performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0B1325] border border-slate-800 rounded-lg">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                categoryFilter === cat
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Column Interactive Device Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List of Devices */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredDevices.map((device) => {
            const isSelected = activeDevice.id === device.id;
            return (
              <button
                key={device.id}
                type="button"
                onClick={() => onSelectDevice(device.id)}
                className={`w-full text-left rounded-xl p-4 border transition-colors ${
                  isSelected
                    ? 'bg-[#0F1B33] border-cyan-500/60'
                    : 'bg-[#0B1325] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">{device.name}</span>
                  <span className="text-[11px] font-mono-data text-cyan-400 shrink-0">
                    {device.category}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{device.supportsOrganOrFunction}</p>
              </button>
            );
          })}
        </div>

        {/* Right Detailed Device Inspector */}
        <div className="lg:col-span-8 bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-6">
          {/* Device Banner + Optional Illustration */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-7 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono-data text-cyan-400">
                <span>{activeDevice.category}</span>
                <span aria-hidden="true">·</span>
                <span>Supports: {activeDevice.supportsOrganOrFunction}</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{activeDevice.name}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{activeDevice.whatItIs}</p>
              {activeDevice.linkedOrganId && (
                <button
                  type="button"
                  onClick={() => onNavigateOrgan(activeDevice.linkedOrganId!)}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors"
                >
                  <span>Explore Supported Organ Anatomy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="md:col-span-5">
              {activeDevice.imageUrl && !failedImages[activeDevice.id] ? (
                <div className="rounded-lg overflow-hidden border border-slate-800 bg-[#060B16] aspect-[4/3]">
                  <img
                    src={activeDevice.imageUrl}
                    alt={`${activeDevice.name} scientific technical rendering`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activeDevice.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-lg border border-slate-800 bg-gradient-to-br from-[#0B1730] to-[#060B16] aspect-[4/3] flex flex-col items-center justify-center p-4 text-center">
                  <Cpu className="w-8 h-8 text-cyan-400 mb-2" />
                  <div className="text-xs font-semibold text-white">{activeDevice.name}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{activeDevice.category} System</div>
                </div>
              )}
            </div>
          </div>

          {/* Engineering Specs Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {activeDevice.engineeringSpecs.map((spec) => (
              <div key={spec.label} className="bg-[#060B16] border border-slate-800 rounded-lg p-3">
                <div className="text-[11px] text-slate-400">{spec.label}</div>
                <div className="text-xs font-mono-data font-medium text-cyan-300 mt-1">{spec.value}</div>
              </div>
            ))}
          </div>

          {/* Interactive Working Principle Schematic */}
          <DeviceSchematic diagramType={activeDevice.diagramType} deviceName={activeDevice.name} />

          {/* Why Used + How It Works + Applications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>Why It Is Used</span>
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed mt-1.5">
                  {activeDevice.whyItIsUsed}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-teal-400" />
                  <span>Real-World Applications</span>
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {activeDevice.realWorldApplications.map((app) => (
                    <li key={app} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-teal-400 font-bold" aria-hidden="true">•</span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-[#060B16] border border-slate-800 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-white mb-3">How It Works — Step by Step</h4>
              <ol className="space-y-2.5">
                {activeDevice.howItWorksSteps.map((step, idx) => (
                  <li key={step} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2.5">
                    <span className="font-mono-data text-xs text-cyan-400 font-semibold mt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
