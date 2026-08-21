import React, { useState } from 'react';
import { Shield, ShieldAlert, Cpu, Terminal, Eye, Fingerprint, Network, Radio, AlertOctagon, CheckCircle } from 'lucide-react';

interface ThreatScenario {
  id: string;
  title: string;
  threatType: 'Host Anomaly' | 'Perimeter Probe' | 'Physical Intrusion' | 'Misconfigured App' | 'Malicious Traffic';
  description: string;
  primarySoftwareDefense: string;
  primaryHardwareDefense: string;
  slideRef: string;
  impactIfUnmitigated: string;
}

const THREAT_SCENARIOS: ThreatScenario[] = [
  {
    id: 'th-1',
    title: 'Port Scanning & Reconnaissance Probe',
    threatType: 'Perimeter Probe',
    description: 'An external attacker sweeps the network with SYN packets to find open listening ports and vulnerable server daemons.',
    primarySoftwareDefense: 'Network & Port Scanners (to baseline/detect open ports) + Software Firewall',
    primaryHardwareDefense: 'Hardware Firewall (blocking unsolicited inbound scan packets via ACL rules)',
    slideRef: 'Slide 22 & 23',
    impactIfUnmitigated: 'Attacker maps listening ports (SSH, RDP, SMB) and launches targeted exploit payloads.',
  },
  {
    id: 'th-2',
    title: 'Application Network Traffic Anomaly & Misconfiguration',
    threatType: 'Misconfigured App',
    description: 'A legacy CRM application suddenly floods internal LAN switches with malformed packets, degrading VoIP audio quality.',
    primarySoftwareDefense: 'Protocol Analyzers (Wireshark) to capture packets, inspect headers, and debug communications',
    primaryHardwareDefense: 'Managed Network Switches (VLAN isolation & port rate limiting)',
    slideRef: 'Slide 22 & 23',
    impactIfUnmitigated: 'Network congestion, dropped packets, and persistent application downtime.',
  },
  {
    id: 'th-3',
    title: 'Endpoint Operating System File Tampering',
    threatType: 'Host Anomaly',
    description: 'A malicious script attempts to rewrite critical OS system files, host registry keys, and root certificates on a Windows workstation.',
    primarySoftwareDefense: 'Host-based Intrusion Detection System (HIDS) to monitor OS activity and trigger alarms',
    primaryHardwareDefense: 'Hardware TPM chip & Secure Boot validation',
    slideRef: 'Slide 22',
    impactIfUnmitigated: 'Complete host compromise, privilege escalation, and rootkit installation.',
  },
  {
    id: 'th-4',
    title: 'Unauthorized Physical Datacenter Breach',
    threatType: 'Physical Intrusion',
    description: 'An unauthorized rogue individual attempts to physically walk into the server room to clone hard drives or insert malicious USBs.',
    primarySoftwareDefense: 'Host-based access logs & physical badge audit daemons',
    primaryHardwareDefense: 'Hardware-based Access Control (Biometric fingerprint or iris scanners)',
    slideRef: 'Slide 23',
    impactIfUnmitigated: 'Physical hardware theft, direct-attached storage compromise, and hardware keylogging.',
  },
  {
    id: 'th-5',
    title: 'Direct Client Origin Snooping & External Web Tracking',
    threatType: 'Malicious Traffic',
    description: 'External web services attempt to correlate internal employee IP addresses and track individual workstation requests.',
    primarySoftwareDefense: 'Host-based Web Filtering Agent',
    primaryHardwareDefense: 'Proxy Server (presents one organization-wide IP, masking internal client origins)',
    slideRef: 'Slide 23',
    impactIfUnmitigated: 'Internal network topology disclosure and client targeting.',
  },
];

export const ThreatDefenseMatrixLab: React.FC = () => {
  const [selectedThreatIdx, setSelectedThreatIdx] = useState(0);
  const [activeDefenses, setActiveDefenses] = useState<{ software: boolean; hardware: boolean }>({
    software: true,
    hardware: true,
  });

  const threat = THREAT_SCENARIOS[selectedThreatIdx];
  const isNeutralized = activeDefenses.software || activeDefenses.hardware;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-7 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Shield className="w-4 h-4" />
            Interactive Lab: Slides 22 & 23 (Hardware vs Software Countermeasures)
          </div>
          <h3 className="text-xl font-bold text-slate-100 mt-1">
            Threat & Countermeasure Matrix Simulator
          </h3>
          <p className="text-sm text-slate-400 mt-0.5">
            Test how software defenses (HIDS, Protocol Analyzers, Scanners) and hardware safeguards (Firewalls, Proxies, Biometrics) neutralize enterprise threats.
          </p>
        </div>
      </div>

      {/* Threat Selector Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {THREAT_SCENARIOS.map((t, idx) => (
          <button
            key={t.id}
            onClick={() => setSelectedThreatIdx(idx)}
            className={`px-3 py-2 rounded-xl border text-left shrink-0 text-xs font-mono transition-all ${
              selectedThreatIdx === idx
                ? 'bg-cyan-950/70 border-cyan-500 text-cyan-200 shadow-md ring-1 ring-cyan-500/50 font-bold'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <div className="text-[10px] text-slate-500 uppercase">{t.threatType}</div>
            <div className="truncate max-w-[180px]">{t.title}</div>
          </button>
        ))}
      </div>

      {/* Main Simulation Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Active Threat Card */}
        <div className="lg:col-span-6 bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 bg-rose-950 text-rose-300 border border-rose-800 font-mono text-xs rounded-md font-bold uppercase flex items-center gap-1.5">
              <AlertOctagon className="w-3.5 h-3.5" />
              Incoming Threat Vector
            </span>
            <span className="text-xs font-mono text-slate-500">{threat.slideRef}</span>
          </div>

          <h4 className="text-base font-bold text-slate-100">{threat.title}</h4>
          <p className="text-xs text-slate-300 leading-relaxed">{threat.description}</p>

          <div className="p-3 bg-rose-950/30 border border-rose-900/50 rounded-lg text-xs">
            <span className="font-mono font-bold text-rose-400 block mb-1">Impact if Unmitigated:</span>
            <span className="text-rose-200 text-[11px]">{threat.impactIfUnmitigated}</span>
          </div>

          {/* Defense Toggles */}
          <div className="pt-2">
            <div className="text-xs font-mono text-slate-400 uppercase font-bold mb-2">
              Toggle Defensive Countermeasure Layers:
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <button
                onClick={() => setActiveDefenses((prev) => ({ ...prev, software: !prev.software }))}
                className={`p-3 rounded-lg border flex items-center gap-2 transition-all ${
                  activeDefenses.software
                    ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200 font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-500 line-through'
                }`}
              >
                <Terminal className="w-4 h-4" />
                <span>Software Layer</span>
              </button>

              <button
                onClick={() => setActiveDefenses((prev) => ({ ...prev, hardware: !prev.hardware }))}
                className={`p-3 rounded-lg border flex items-center gap-2 transition-all ${
                  activeDefenses.hardware
                    ? 'bg-purple-950/60 border-purple-500 text-purple-200 font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-500 line-through'
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span>Hardware Layer</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Neutralization & Technology Analysis */}
        <div className="lg:col-span-6 bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
                Defense Analysis (Cisco Slide 22 & 23)
              </span>
              <span className={`text-xs font-mono font-bold flex items-center gap-1 ${
                isNeutralized ? 'text-emerald-400' : 'text-rose-400'
              }`}>
                {isNeutralized ? <CheckCircle className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
                {isNeutralized ? 'THREAT NEUTRALIZED' : 'SYSTEM EXPOSED!'}
              </span>
            </div>

            {/* Specific Technology Breakdown */}
            <div className="space-y-3 text-xs">
              <div className={`p-3 rounded-lg border transition-all ${
                activeDefenses.software
                  ? 'bg-slate-900 border-cyan-500/50'
                  : 'bg-slate-900/40 border-slate-800/80 opacity-50'
              }`}>
                <div className="font-mono font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Software Safeguard (Slide 22)
                </div>
                <div className="text-slate-200 leading-relaxed">{threat.primarySoftwareDefense}</div>
              </div>

              <div className={`p-3 rounded-lg border transition-all ${
                activeDefenses.hardware
                  ? 'bg-slate-900 border-purple-500/50'
                  : 'bg-slate-900/40 border-slate-800/80 opacity-50'
              }`}>
                <div className="font-mono font-bold text-purple-400 mb-1 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  Hardware Safeguard (Slide 23)
                </div>
                <div className="text-slate-200 leading-relaxed">{threat.primaryHardwareDefense}</div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 text-[11px] text-slate-400 font-mono">
            Defense-in-Depth: Combining host software telemetry with dedicated perimeter hardware ensures resilient multi-tiered security.
          </div>
        </div>
      </div>
    </div>
  );
};
