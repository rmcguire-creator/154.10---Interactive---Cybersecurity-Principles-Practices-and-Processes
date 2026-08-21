import React, { useState } from 'react';
import { HardDrive, Server, Cloud, AlertOctagon, CheckCircle2, ShieldAlert, Cpu, Network, RefreshCw } from 'lucide-react';

interface StorageType {
  id: string;
  name: string;
  acronym: string;
  slideRef: string;
  category: 'Local Host' | 'Array' | 'Network Appliance' | 'Enterprise Network' | 'Off-Premises';
  definition: string;
  sharingScope: string;
  performanceLevel: string;
  redundancyType: string;
  securityChallenges: string[];
  recommendedDefenses: string[];
  disks: number;
  toleratedDiskFailures: number;
}

const STORAGE_SYSTEMS: StorageType[] = [
  {
    id: 'das',
    name: 'Direct-Attached Storage',
    acronym: 'DAS',
    slideRef: 'Slide 13 & 14',
    category: 'Local Host',
    definition: 'Storage connected directly to an individual computer (internal SSD/HDD, external USB). By default, not set up to share with other network devices.',
    sharingScope: 'Single host only (unshared by default)',
    performanceLevel: 'High local bus speed (SATA/NVMe)',
    redundancyType: 'Zero redundancy (single point of failure)',
    securityChallenges: [
      'One of the most difficult storage types to manage and control centrally across an enterprise.',
      'Highly vulnerable to malicious attacks on the local host and physical media theft.',
      'Manual, decentralized backups often neglected by end-users.',
    ],
    recommendedDefenses: [
      'Limit the types of sensitive data permitted on direct-attached endpoints.',
      'Enforce full-disk encryption (BitLocker / FileVault).',
      'Automate background backup syncing to network storage.',
    ],
    disks: 1,
    toleratedDiskFailures: 0,
  },
  {
    id: 'raid1',
    name: 'RAID 1 (Mirrored Array)',
    acronym: 'RAID 1',
    slideRef: 'Slide 13',
    category: 'Array',
    definition: 'Uses multiple hard drives in an array, duplicating data simultaneously across paired disks so the operating system sees them as a single logical drive.',
    sharingScope: 'Local host or integrated into NAS/SAN',
    performanceLevel: 'Fast read throughput, standard write speed',
    redundancyType: '100% Mirroring (1 drive failure tolerated)',
    securityChallenges: [
      'Mirroring protects against hardware failure, but does NOT protect against ransomware encryption (ransomware is mirrored instantly).',
      'Requires separate air-gapped backups.',
    ],
    recommendedDefenses: [
      'Hot-swappable drives for zero-downtime maintenance.',
      'Combine RAID with immutable snapshot policies.',
    ],
    disks: 2,
    toleratedDiskFailures: 1,
  },
  {
    id: 'raid5',
    name: 'RAID 5 (Block Striping with Distributed Parity)',
    acronym: 'RAID 5',
    slideRef: 'Slide 13',
    category: 'Array',
    definition: 'Combines 3 or more disks with distributed parity blocks across all drives. Delivers both high performance and fault tolerance.',
    sharingScope: 'Host or Server appliance level',
    performanceLevel: 'High read throughput with balanced write performance',
    redundancyType: 'Parity calculation (1 drive failure tolerated)',
    securityChallenges: [
      'High rebuild times during drive replacement can stress remaining disks.',
    ],
    recommendedDefenses: [
      'Regular SMART disk health monitoring and automated alerts.',
    ],
    disks: 3,
    toleratedDiskFailures: 1,
  },
  {
    id: 'nas',
    name: 'Network Attached Storage',
    acronym: 'NAS',
    slideRef: 'Slide 13 & 14',
    category: 'Network Appliance',
    definition: 'Dedicated storage appliance connected directly to a network (LAN) allowing file-level storage and retrieval from a centralized location by authorized users. Highly flexible and scalable.',
    sharingScope: 'Centralized network-wide (file-level SMB/NFS)',
    performanceLevel: 'Gigabit/10GbE network constrained',
    redundancyType: 'Internal RAID + scheduled snapshot backups',
    securityChallenges: [
      'Vulnerable to network-based brute-force attacks if access controls are weak.',
      'Misconfigured share permissions can expose confidential files to unauthorized LAN users.',
    ],
    recommendedDefenses: [
      'Role-based access control (RBAC) and Active Directory integration.',
      'Network segmentation isolating the NAS on a dedicated storage VLAN.',
    ],
    disks: 4,
    toleratedDiskFailures: 2,
  },
  {
    id: 'san',
    name: 'Storage Area Network',
    acronym: 'SAN',
    slideRef: 'Slide 13 & 14',
    category: 'Enterprise Network',
    definition: 'A dedicated, high-speed network-based storage system utilizing Fibre Channel or iSCSI interfaces to connect multiple enterprise servers to a centralized block storage repository.',
    sharingScope: 'Enterprise multi-server block access',
    performanceLevel: 'Ultra-low latency, multi-gigabit throughput',
    redundancyType: 'High-availability controller clustering & dual fabrics',
    securityChallenges: [
      'High architectural complexity requiring specialized SAN zoning and LUN masking.',
      'Centralized single repository requires military-grade physical & logical security.',
    ],
    recommendedDefenses: [
      'Fibre channel switch zoning and LUN masking.',
      'Dual redundant fabric paths and encrypted data-at-rest modules.',
    ],
    disks: 6,
    toleratedDiskFailures: 3,
  },
  {
    id: 'cloud',
    name: 'Cloud Storage',
    acronym: 'Cloud',
    slideRef: 'Slide 13',
    category: 'Off-Premises',
    definition: 'Remote storage utilizing data center provider infrastructure accessible from any computer with Internet access, usually provided on a subscription basis.',
    sharingScope: 'Global Internet accessibility with IAM permissions',
    performanceLevel: 'Scalable bandwidth with edge CDN caching',
    redundancyType: 'Geographic multi-region replication (99.999999999% durability)',
    securityChallenges: [
      'Third-party provider risk and shared responsibility compliance.',
      'Misconfigured cloud bucket public permissions leading to public data leaks.',
    ],
    recommendedDefenses: [
      'Strict Cloud IAM least-privilege policies and mandatory Multi-Factor Authentication (MFA).',
      'Client-side encryption before uploading sensitive records.',
    ],
    disks: 8,
    toleratedDiskFailures: 4,
  },
];

export const StorageArchitectureLab: React.FC = () => {
  const [selectedSystemId, setSelectedSystemId] = useState('das');
  const [failedDisks, setFailedDisks] = useState<number[]>([]);

  const currentSystem = STORAGE_SYSTEMS.find((s) => s.id === selectedSystemId) || STORAGE_SYSTEMS[0];

  const handleSelectSystem = (id: string) => {
    setSelectedSystemId(id);
    setFailedDisks([]);
  };

  const toggleDiskFailure = (diskIndex: number) => {
    setFailedDisks((prev) =>
      prev.includes(diskIndex) ? prev.filter((d) => d !== diskIndex) : [...prev, diskIndex]
    );
  };

  const resetFailures = () => {
    setFailedDisks([]);
  };

  const isDataLost = failedDisks.length > currentSystem.toleratedDiskFailures;
  const isDegraded = failedDisks.length > 0 && !isDataLost;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-7 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Server className="w-4 h-4" />
            Interactive Lab: Slide 13 & 14 (Data at Rest Storage Comparison)
          </div>
          <h3 className="text-xl font-bold text-slate-100 mt-1">
            Data at Rest: Storage Architecture & Failure Simulator
          </h3>
          <p className="text-sm text-slate-400 mt-0.5">
            Compare DAS, RAID, NAS, SAN, and Cloud Storage. Simulate hardware disk failures to evaluate fault tolerance and enterprise risk.
          </p>
        </div>
      </div>

      {/* Storage Architecture Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
        {STORAGE_SYSTEMS.map((sys) => (
          <button
            key={sys.id}
            id={`storage-tab-${sys.id}`}
            onClick={() => handleSelectSystem(sys.id)}
            className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
              selectedSystemId === sys.id
                ? 'bg-cyan-950/70 border-cyan-500 text-cyan-200 shadow-md ring-1 ring-cyan-500/50'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-xs">{sys.acronym}</span>
              {sys.id === 'cloud' ? (
                <Cloud className="w-3.5 h-3.5" />
              ) : sys.id === 'san' || sys.id === 'nas' ? (
                <Network className="w-3.5 h-3.5" />
              ) : (
                <HardDrive className="w-3.5 h-3.5" />
              )}
            </div>
            <div className="text-[11px] font-semibold truncate text-slate-200 mt-1">
              {sys.name}
            </div>
          </button>
        ))}
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Drive Array Stage */}
        <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
                Interactive Disk Array ({currentSystem.disks} Units)
              </span>
              <button
                onClick={resetFailures}
                className="text-[11px] text-slate-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                Reset Disks
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Click any disk below to simulate physical drive head crash or sector failure:
            </p>

            {/* Disks Grid */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {Array.from({ length: currentSystem.disks }).map((_, idx) => {
                const isFailed = failedDisks.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleDiskFailure(idx)}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      isFailed
                        ? 'bg-rose-950/70 border-rose-500 text-rose-300 animate-pulse'
                        : 'bg-slate-900 border-slate-700 hover:border-cyan-500 text-slate-300'
                    }`}
                  >
                    <HardDrive className={`w-6 h-6 mx-auto mb-1 ${isFailed ? 'text-rose-400' : 'text-cyan-400'}`} />
                    <div className="text-[10px] font-mono font-bold">Disk {idx + 1}</div>
                    <div className={`text-[9px] font-mono ${isFailed ? 'text-rose-400 font-bold' : 'text-emerald-400'}`}>
                      {isFailed ? 'FAILED' : 'HEALTHY'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Real-time Health Status Card */}
          <div className={`p-4 rounded-xl border transition-all ${
            isDataLost
              ? 'bg-rose-950/40 border-rose-500/70 text-rose-200'
              : isDegraded
              ? 'bg-amber-950/40 border-amber-500/70 text-amber-200'
              : 'bg-emerald-950/40 border-emerald-500/70 text-emerald-200'
          }`}>
            <div className="flex items-start gap-2.5">
              {isDataLost ? (
                <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              ) : isDegraded ? (
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-bold text-xs uppercase font-mono">
                  {isDataLost
                    ? 'DATA LOSS OCCURRED!'
                    : isDegraded
                    ? 'DEGRADED STATE (FAULT TOLERANCE ACTIVE)'
                    : 'ARRAY FULLY OPERATIONAL'}
                </div>
                <div className="text-[11px] opacity-90 mt-1 leading-relaxed">
                  {isDataLost
                    ? `Tolerance exceeded (${currentSystem.toleratedDiskFailures} allowed, ${failedDisks.length} failed). Restore from offline backup required!`
                    : isDegraded
                    ? `Operating with ${failedDisks.length} failed drive(s). Parity / mirroring is protecting data availability.`
                    : `Zero disk failures. Full read/write speed operational.`}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Analysis & Cisco Slide Details */}
        <div className="lg:col-span-7 bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              {currentSystem.name} ({currentSystem.acronym})
            </h4>
            <span className="px-2.5 py-0.5 bg-slate-900 border border-slate-800 text-cyan-400 font-mono text-[11px] rounded-md">
              {currentSystem.slideRef}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {currentSystem.definition}
          </p>

          {/* Quick Spec Matrix */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">SHARING SCOPE</span>
              <span className="text-slate-200">{currentSystem.sharingScope}</span>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">REDUNDANCY MODEL</span>
              <span className="text-emerald-400">{currentSystem.redundancyType}</span>
            </div>
          </div>

          {/* Cybersecurity Challenges & Defenses (Slide 14) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2">
            <div className="p-3 bg-rose-950/20 border border-rose-900/40 rounded-lg">
              <span className="font-mono font-bold text-rose-400 block mb-1.5 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                Security Challenges (Slide 14)
              </span>
              <ul className="space-y-1 text-slate-300 text-[11px]">
                {currentSystem.securityChallenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-1">
                    <span className="text-rose-400 font-mono">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-lg">
              <span className="font-mono font-bold text-emerald-400 block mb-1.5 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Recommended Defenses
              </span>
              <ul className="space-y-1 text-slate-300 text-[11px]">
                {currentSystem.recommendedDefenses.map((d, i) => (
                  <li key={i} className="flex items-start gap-1">
                    <span className="text-emerald-400 font-mono">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
