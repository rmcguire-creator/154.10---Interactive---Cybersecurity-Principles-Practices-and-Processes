import React, { useState } from 'react';
import { Shield, Database, Users, CheckCircle, Sparkles, Layers, RefreshCw, Lock, ArrowRight } from 'lucide-react';

interface IntersectionDetail {
  title: string;
  technologies: string[];
  policies: string[];
  peopleActions: string[];
  ciscoSlideRef: string;
  summary: string;
}

const PRINCIPLES = [
  { id: 'confidentiality', label: 'Confidentiality', desc: 'Prevent unauthorized data disclosure', color: 'cyan' },
  { id: 'integrity', label: 'Integrity', desc: 'Ensure data accuracy & trustworthiness', color: 'emerald' },
  { id: 'availability', label: 'Availability', desc: 'Guarantee timely & reliable resource access', color: 'amber' },
] as const;

const STATES = [
  { id: 'transit', label: 'Data in Transit', desc: 'Traversing networks (wired/wireless)', color: 'blue' },
  { id: 'rest', label: 'Data at Rest', desc: 'Stored in DAS, RAID, NAS, SAN, Cloud', color: 'purple' },
  { id: 'process', label: 'Data in Process', desc: 'In RAM/CPU during input/modification/output', color: 'rose' },
] as const;

const SAFEGUARDS = [
  { id: 'tech', label: 'Technology', desc: 'Hardware & software appliances/cryptography' },
  { id: 'policy', label: 'Policy & Practices', desc: 'AUP, password rules, maintenance specs' },
  { id: 'people', label: 'People (Awareness)', desc: 'Education, onboarding, gamification, CTF' },
] as const;

// Knowledge mapping for the 3x3 intersections
const CUBE_MATRIX: Record<string, IntersectionDetail> = {
  'confidentiality_transit': {
    title: 'Confidentiality in Transit',
    technologies: ['VPN Tunnels', 'SSL/TLS Protocols', 'IPsec Encryption', 'WPA3 Enterprise'],
    policies: ['Remote Access Policy', 'Mandatory VPN Connection Policy'],
    peopleActions: ['Verify HTTPS/SSL lock icons before entering credentials', 'Avoid unsecured public Wi-Fi'],
    ciscoSlideRef: 'Slide 17',
    summary: 'Encrypt network packets across transit pathways to prevent eavesdropping and packet sniffing.'
  },
  'confidentiality_rest': {
    title: 'Confidentiality at Rest',
    technologies: ['AES-256 Full-Disk Encryption', 'Tokenization (PCI-DSS)', 'DRM & IRM containers'],
    policies: ['Sensitive Data Storage Restrictions on DAS', 'Data Classification Policy'],
    peopleActions: ['Lock physical workstations when stepping away', 'Never copy unencrypted PII to personal USBs'],
    ciscoSlideRef: 'Slide 5, 13',
    summary: 'Protect non-volatile storage using tokenization and cryptographic encryption vaults.'
  },
  'confidentiality_process': {
    title: 'Confidentiality in Process',
    technologies: ['Memory Enclaves (Intel SGX)', 'Process Isolation', 'Ephemeral Key Generation'],
    policies: ['Clean Desk and Screen Visibility Rules', 'Privileged Memory Access Restrictions'],
    peopleActions: ['Position screens away from public view', 'Safeguard printer output trays containing sensitive documents'],
    ciscoSlideRef: 'Slide 18',
    summary: 'Prevent unauthorized observation during input forms, RAM computations, and physical document output.'
  },
  'integrity_transit': {
    title: 'Integrity in Transit',
    technologies: ['HMAC (Hash-based MAC)', 'Digital Signatures', 'TLS Integrity Handshake', 'Checksum Redundancy'],
    policies: ['Protocol Standard Compliance (IP/HTTP specs)', 'Network Transmission Standards'],
    peopleActions: ['Verify file checksums (SHA-256) when downloading software packages', 'Report packet tampering alerts'],
    ciscoSlideRef: 'Slide 10, 17',
    summary: 'Use cryptographic hashes to ensure transmitted packets are not modified in flight.'
  },
  'integrity_rest': {
    title: 'Integrity at Rest',
    technologies: ['RAID Parity Checking', 'Database Checksumming', 'File Integrity Monitoring (HIDS)', 'Immutable Backups'],
    policies: ['Centralized Backup Automation Standards', 'Storage Access Control Lists (ACL)'],
    peopleActions: ['Periodically verify backup archive hashes against source databases', 'Audit directory permission changes'],
    ciscoSlideRef: 'Slide 6, 13',
    summary: 'Prevent unauthorized alterations or corruption of stored files and disk arrays.'
  },
  'integrity_process': {
    title: 'Integrity in Process',
    technologies: ['Input Validation Filters', 'Format Mismatch Scrubbers', 'Buffer Overflow Mitigations', 'Sensor Diagnostics'],
    policies: ['Software Testing and Update Policies', 'Data Entry Quality Standards'],
    peopleActions: ['Double-check manual input fields', 'Verify sensor calibration and reporting status'],
    ciscoSlideRef: 'Slide 18-19',
    summary: 'Halt data corruption during initial capture, computational modification, and output generation.'
  },
  'availability_transit': {
    title: 'Availability in Transit',
    technologies: ['Mutual Authentication Systems', 'Redundant Network Links', 'DDoS Mitigation Appliances', 'Load Balancers'],
    policies: ['Network Maintenance Policies', 'Bandwidth Quota Management'],
    peopleActions: ['Respond promptly to network outage tickets', 'Follow change management schedules for router maintenance'],
    ciscoSlideRef: 'Slide 17',
    summary: 'Deploy mutual authentication (user-to-server and server-to-user) and link redundancy to guarantee connectivity.'
  },
  'availability_rest': {
    title: 'Availability at Rest',
    technologies: ['RAID Fault Tolerance', 'SAN/NAS High-Speed Storage', 'Automated Cloud Snapshots', 'Off-site Cold Vaults'],
    policies: ['Disaster Recovery (DR) & Backup Testing Policies', 'Equipment Replacement Cycles'],
    peopleActions: ['Conduct regular disaster planning drills', 'Perform component cleaning and hardware alignment'],
    ciscoSlideRef: 'Slide 7, 13',
    summary: 'Ensure stored records are immediately retrievable through hardware redundancy and verified backup procedures.'
  },
  'availability_process': {
    title: 'Availability in Process',
    technologies: ['Host-based IDS (HIDS)', 'Continuous Activity Monitoring', 'High-Availability Server Clusters', 'Watchdog Daemons'],
    policies: ['Incident Handling Policies', 'OS & Application Patching Schedules'],
    peopleActions: ['Monitor system alerts, event logs, and access logs in real-time', 'Execute emergency incident recovery runbooks'],
    ciscoSlideRef: 'Slide 8, 18',
    summary: 'Maintain system operational uptime during active computations and real-time decision-making.'
  },
};

const CHALLENGE_SCENARIOS = [
  {
    id: 1,
    scenario: 'An organization deploys IPsec VPN tunnels to ensure remote teleworkers cannot have their confidential packets intercepted while transmitting over coffee-shop Wi-Fi.',
    correctPrinciple: 'confidentiality',
    correctState: 'transit',
    correctSafeguard: 'tech',
    explanation: 'IPsec tunnels (Technology) protect the secrecy (Confidentiality) of network traffic (Data in Transit).',
  },
  {
    id: 2,
    scenario: 'The IT department conducts an unannounced Disaster Recovery drill where backup files on NAS/SAN are tested to verify they can be fully restored within 2 hours.',
    correctPrinciple: 'availability',
    correctState: 'rest',
    correctSafeguard: 'policy',
    explanation: 'Disaster recovery drills and backup testing (Policy & Practices) guarantee timely retrieval (Availability) of stored data (Data at Rest).',
  },
  {
    id: 3,
    scenario: 'A software engineer writes strict input sanitization filters to prevent malformed data entry from corrupting active RAM memory buffers during order calculations.',
    correctPrinciple: 'integrity',
    correctState: 'process',
    correctSafeguard: 'tech',
    explanation: 'Input validation (Technology) prevents data corruption and ensures accuracy (Integrity) during computation (Data in Process).',
  },
];

export const CubeExplorerLab: React.FC = () => {
  const [selectedPrinciple, setSelectedPrinciple] = useState<typeof PRINCIPLES[number]['id']>('confidentiality');
  const [selectedState, setSelectedState] = useState<typeof STATES[number]['id']>('transit');
  const [selectedSafeguard, setSelectedSafeguard] = useState<typeof SAFEGUARDS[number]['id']>('tech');
  
  // Challenge mode state
  const [activeTab, setActiveTab] = useState<'matrix' | 'challenge'>('matrix');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [challengeAnswers, setChallengeAnswers] = useState<{ principle?: string; state?: string; safeguard?: string }>({});
  const [challengeFeedback, setChallengeFeedback] = useState<{ correct?: boolean; message?: string } | null>(null);

  const currentKey = `${selectedPrinciple}_${selectedState}`;
  const detail = CUBE_MATRIX[currentKey];

  const handleCheckChallenge = () => {
    const curr = CHALLENGE_SCENARIOS[challengeIdx];
    const isP = challengeAnswers.principle === curr.correctPrinciple;
    const isS = challengeAnswers.state === curr.correctState;
    const isG = challengeAnswers.safeguard === curr.correctSafeguard;

    if (isP && isS && isG) {
      setChallengeFeedback({
        correct: true,
        message: `Outstanding! ${curr.explanation}`,
      });
    } else {
      setChallengeFeedback({
        correct: false,
        message: `Not quite. Check your 3 dimensions. ${curr.explanation}`,
      });
    }
  };

  const nextChallenge = () => {
    setChallengeIdx((prev) => (prev + 1) % CHALLENGE_SCENARIOS.length);
    setChallengeAnswers({});
    setChallengeFeedback(null);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-7 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            Interactive Lab: Slide 4 & 9 (Sorcery Cube)
          </div>
          <h3 className="text-xl font-bold text-slate-100 mt-1">
            The Cybersecurity Cube 3D Matrix Simulator
          </h3>
          <p className="text-sm text-slate-400 mt-0.5">
            Select dimensions across the 3 axes to discover exact technical countermeasures, policies, and human protocols.
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            id="cube-matrix-tab-btn"
            onClick={() => setActiveTab('matrix')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'matrix'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Matrix Explorer
          </button>
          <button
            id="cube-challenge-tab-btn"
            onClick={() => setActiveTab('challenge')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'challenge'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Cube Scatter Lab
          </button>
        </div>
      </div>

      {activeTab === 'matrix' ? (
        <div className="space-y-6">
          {/* 3 Axes Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Axis 1: Principles */}
            <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  1. Security Principle
                </h4>
              </div>
              <div className="space-y-2">
                {PRINCIPLES.map((p) => (
                  <button
                    key={p.id}
                    id={`cube-principle-${p.id}`}
                    onClick={() => setSelectedPrinciple(p.id)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all ${
                      selectedPrinciple === p.id
                        ? 'bg-cyan-950/60 border-cyan-500/80 text-cyan-200 font-medium'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-slate-200">{p.label}</div>
                    <div className="text-[11px] opacity-75 mt-0.5">{p.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Axis 2: Data States */}
            <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-4 h-4 text-purple-400" />
                <h4 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
                  2. Data State
                </h4>
              </div>
              <div className="space-y-2">
                {STATES.map((s) => (
                  <button
                    key={s.id}
                    id={`cube-state-${s.id}`}
                    onClick={() => setSelectedState(s.id)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all ${
                      selectedState === s.id
                        ? 'bg-purple-950/60 border-purple-500/80 text-purple-200 font-medium'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-slate-200">{s.label}</div>
                    <div className="text-[11px] opacity-75 mt-0.5">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Axis 3: Safeguards */}
            <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  3. Safeguard Pillar
                </h4>
              </div>
              <div className="space-y-2">
                {SAFEGUARDS.map((g) => (
                  <button
                    key={g.id}
                    id={`cube-safeguard-${g.id}`}
                    onClick={() => setSelectedSafeguard(g.id)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all ${
                      selectedSafeguard === g.id
                        ? 'bg-emerald-950/60 border-emerald-500/80 text-emerald-200 font-medium'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-slate-200">{g.label}</div>
                    <div className="text-[11px] opacity-75 mt-0.5">{g.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Intersection Display */}
          {detail && (
            <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/40 rounded-xl p-5 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold">
                    {detail.title}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Ref: {detail.ciscoSlideRef}
                  </span>
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Pillar Focus: <span className="text-emerald-400 font-semibold">{SAFEGUARDS.find(s => s.id === selectedSafeguard)?.label}</span>
                </div>
              </div>

              <p className="text-sm text-slate-300 mb-4 font-normal">
                {detail.summary}
              </p>

              {/* Breakdown based on safeguard */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {/* Tech Column */}
                <div className={`p-3 rounded-lg border transition-all ${
                  selectedSafeguard === 'tech'
                    ? 'bg-cyan-950/40 border-cyan-500/60 ring-1 ring-cyan-500/50'
                    : 'bg-slate-950/40 border-slate-800/80 opacity-70'
                }`}>
                  <div className="font-mono font-bold text-cyan-400 uppercase mb-2 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    Technology Safeguards
                  </div>
                  <ul className="space-y-1.5 text-slate-300">
                    {detail.technologies.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-cyan-400 font-mono">•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Policy Column */}
                <div className={`p-3 rounded-lg border transition-all ${
                  selectedSafeguard === 'policy'
                    ? 'bg-purple-950/40 border-purple-500/60 ring-1 ring-purple-500/50'
                    : 'bg-slate-950/40 border-slate-800/80 opacity-70'
                }`}>
                  <div className="font-mono font-bold text-purple-400 uppercase mb-2 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5" />
                    Policies & Standards
                  </div>
                  <ul className="space-y-1.5 text-slate-300">
                    {detail.policies.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-purple-400 font-mono">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* People Column */}
                <div className={`p-3 rounded-lg border transition-all ${
                  selectedSafeguard === 'people'
                    ? 'bg-emerald-950/40 border-emerald-500/60 ring-1 ring-emerald-500/50'
                    : 'bg-slate-950/40 border-slate-800/80 opacity-70'
                }`}>
                  <div className="font-mono font-bold text-emerald-400 uppercase mb-2 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    People & Awareness
                  </div>
                  <ul className="space-y-1.5 text-slate-300">
                    {detail.peopleActions.map((a, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-emerald-400 font-mono">•</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Challenge Mode (Sorcery Cube Scatter) */
        <div className="space-y-5 bg-slate-950/80 p-5 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-cyan-400 font-bold">
              Challenge {challengeIdx + 1} of {CHALLENGE_SCENARIOS.length}
            </span>
            <button
              onClick={nextChallenge}
              className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              Skip / Next
            </button>
          </div>

          <div className="p-4 bg-slate-900/90 rounded-lg border border-slate-800 text-sm text-slate-200 leading-relaxed">
            <span className="font-bold text-cyan-300">Scenario: </span>
            {CHALLENGE_SCENARIOS[challengeIdx].scenario}
          </div>

          {/* Selectors for Challenge */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Choose Principle */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">1. Principle</label>
              <select
                value={challengeAnswers.principle || ''}
                onChange={(e) => setChallengeAnswers({ ...challengeAnswers, principle: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg p-2 focus:ring-1 focus:ring-cyan-500 focus:outline-none"
              >
                <option value="">Select Principle...</option>
                {PRINCIPLES.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>

            {/* Choose State */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">2. Data State</label>
              <select
                value={challengeAnswers.state || ''}
                onChange={(e) => setChallengeAnswers({ ...challengeAnswers, state: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg p-2 focus:ring-1 focus:ring-purple-500 focus:outline-none"
              >
                <option value="">Select Data State...</option>
                {STATES.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>

            {/* Choose Safeguard */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">3. Safeguard</label>
              <select
                value={challengeAnswers.safeguard || ''}
                onChange={(e) => setChallengeAnswers({ ...challengeAnswers, safeguard: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg p-2 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="">Select Safeguard...</option>
                {SAFEGUARDS.map((g) => (
                  <option key={g.id} value={g.id}>{g.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Action button */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleCheckChallenge}
              disabled={!challengeAnswers.principle || !challengeAnswers.state || !challengeAnswers.safeguard}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center gap-1.5"
            >
              Verify Cube Coordinates
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {challengeFeedback && (
              <button
                onClick={nextChallenge}
                className="text-xs text-cyan-400 hover:underline font-mono"
              >
                Next Scenario →
              </button>
            )}
          </div>

          {/* Feedback */}
          {challengeFeedback && (
            <div className={`p-3 rounded-lg border text-xs leading-relaxed flex items-start gap-2 ${
              challengeFeedback.correct
                ? 'bg-emerald-950/50 border-emerald-500/60 text-emerald-200'
                : 'bg-rose-950/50 border-rose-500/60 text-rose-200'
            }`}>
              <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <div>{challengeFeedback.message}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
