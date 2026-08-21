import React, { useState } from 'react';
import { Layers, Hash, Server, Radio, KeyRound, Shield, Cpu } from 'lucide-react';
import { CubeExplorerLab } from './labs/CubeExplorerLab';
import { HashIntegrityLab } from './labs/HashIntegrityLab';
import { StorageArchitectureLab } from './labs/StorageArchitectureLab';
import { TransitThreatSimulatorLab } from './labs/TransitThreatSimulatorLab';
import { PasswordPolicyLab } from './labs/PasswordPolicyLab';
import { ThreatDefenseMatrixLab } from './labs/ThreatDefenseMatrixLab';

const LABS = [
  {
    id: 'cube',
    title: 'Cybersecurity Cube 3D Matrix',
    subtitle: 'Slides 4 & 9: CIA Principles × Data States × Safeguards',
    icon: Layers,
    component: CubeExplorerLab,
    badge: 'Core Framework',
  },
  {
    id: 'hash',
    title: 'Packet Tracer 10.10: Hash & HMAC Verifier',
    subtitle: 'Slides 6 & 10: SHA-256, Secret Keys, & Avalanche Effect',
    icon: Hash,
    component: HashIntegrityLab,
    badge: 'Packet Tracer',
  },
  {
    id: 'storage',
    title: 'Storage Architectures & Disk Failure Lab',
    subtitle: 'Slides 13 & 14: DAS vs RAID vs NAS vs SAN vs Cloud',
    icon: Server,
    component: StorageArchitectureLab,
    badge: 'Data at Rest',
  },
  {
    id: 'transit',
    title: 'Transmission & Packet Interceptor Simulator',
    subtitle: 'Slides 15–17: Wired/Wireless, VPN/IPsec, & Mutual Auth',
    icon: Radio,
    component: TransitThreatSimulatorLab,
    badge: 'Data in Transit',
  },
  {
    id: 'password',
    title: 'Password Standard & History Auditor',
    subtitle: 'Slide 28: 30-Day Rotation & 12-Month Reuse Blocker',
    icon: KeyRound,
    component: PasswordPolicyLab,
    badge: 'Standards',
  },
  {
    id: 'defense',
    title: 'Threat & Countermeasure Matrix',
    subtitle: 'Slides 22 & 23: Software HIDS vs Hardware Appliances',
    icon: Shield,
    component: ThreatDefenseMatrixLab,
    badge: 'Countermeasures',
  },
];

export const LabHubView: React.FC = () => {
  const [activeLabId, setActiveLabId] = useState('cube');
  const activeLab = LABS.find((l) => l.id === activeLabId) || LABS[0];
  const LabComponent = activeLab.component;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Lab Center Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
          <Cpu className="w-4 h-4" />
          Virtual Cybersecurity Sandbox Center
        </div>
        <h2 className="text-2xl font-bold text-slate-100">
          Module 10 Interactive Technical Laboratories
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
          Hands-on simulation widgets mapped directly to the Cisco Endpoint Security curriculum. Test cryptographic integrity, storage redundancy, and perimeter defenses.
        </p>

        {/* Labs Grid / Selector */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 mt-6">
          {LABS.map((lab) => {
            const Icon = lab.icon;
            const isCurrent = activeLabId === lab.id;

            return (
              <button
                key={lab.id}
                id={`lab-tab-${lab.id}`}
                onClick={() => setActiveLabId(lab.id)}
                className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                  isCurrent
                    ? 'bg-cyan-950/80 border-cyan-500 text-cyan-200 shadow-md ring-1 ring-cyan-500/50 font-semibold'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-4 h-4 ${isCurrent ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span className="text-[9px] font-mono px-1.5 py-0.5 bg-slate-900 rounded border border-slate-800 text-cyan-300">
                    {lab.badge}
                  </span>
                </div>
                <div className="text-xs font-semibold truncate text-slate-200">
                  {lab.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Active Lab Component */}
      <div className="pt-2">
        <LabComponent />
      </div>
    </div>
  );
};
