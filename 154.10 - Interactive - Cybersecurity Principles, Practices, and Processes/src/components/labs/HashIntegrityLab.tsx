import React, { useState, useEffect } from 'react';
import { Hash, Key, Check, AlertTriangle, RefreshCw, Zap, ShieldCheck, Terminal, Copy } from 'lucide-react';
import { computeSHA256, computeHMAC, calculateHexBitDifference } from '../../utils/cryptoSim';

const PRESET_FILES = [
  {
    name: 'wire_transfer_auth.json',
    content: '{\n  "transferId": "TX-994812",\n  "amount": 250000.00,\n  "currency": "USD",\n  "recipient": "Enterprise Corp",\n  "status": "APPROVED"\n}',
    type: 'Financial Ledger',
  },
  {
    name: 'patient_dosage_rx.txt',
    content: 'PATIENT: John Doe (ID: #4481)\nMEDICATION: Epinephrine 0.3mg\nINTERVAL: As directed\nPHYSICIAN: Dr. Sarah Vance, MD',
    type: 'Critical Medical Record',
  },
  {
    name: 'firmware_v2.4_release.bin',
    content: 'Cisco-IOS-XE-17.6.3a-SYSTEM-INTEGRITY-SIG-V4-VERIFIED-VALID',
    type: 'System Firmware',
  },
];

export const HashIntegrityLab: React.FC = () => {
  const [selectedFileIdx, setSelectedFileIdx] = useState(0);
  const [originalContent, setOriginalContent] = useState(PRESET_FILES[0].content);
  const [currentContent, setCurrentContent] = useState(PRESET_FILES[0].content);
  const [secretKey, setSecretKey] = useState('CiscoP@cketTracer2026!');
  
  // Hashing states
  const [originalHash, setOriginalHash] = useState('');
  const [currentHash, setCurrentHash] = useState('');
  const [originalHMAC, setOriginalHMAC] = useState('');
  const [currentHMAC, setCurrentHMAC] = useState('');

  // Mode tab
  const [activeTab, setActiveTab] = useState<'hashing' | 'hmac' | 'packet_tracer'>('hashing');
  const [copied, setCopied] = useState(false);

  // Compute hashes on changes
  useEffect(() => {
    let isMounted = true;
    async function updateHashes() {
      const origH = await computeSHA256(originalContent);
      const currH = await computeSHA256(currentContent);
      const origM = await computeHMAC(originalContent, secretKey);
      const currM = await computeHMAC(currentContent, secretKey);

      if (isMounted) {
        setOriginalHash(origH);
        setCurrentHash(currH);
        setOriginalHMAC(origM);
        setCurrentHMAC(currM);
      }
    }
    updateHashes();
    return () => { isMounted = false; };
  }, [originalContent, currentContent, secretKey]);

  const handleSelectPreset = (idx: number) => {
    setSelectedFileIdx(idx);
    setOriginalContent(PRESET_FILES[idx].content);
    setCurrentContent(PRESET_FILES[idx].content);
  };

  const handleTamperOneChar = () => {
    if (selectedFileIdx === 0) {
      // Tamper amount
      const tampered = originalContent.replace('250000.00', '950000.00');
      setCurrentContent(tampered);
    } else if (selectedFileIdx === 1) {
      // Tamper dosage
      const tampered = originalContent.replace('0.3mg', '3.0mg');
      setCurrentContent(tampered);
    } else {
      const tampered = originalContent + ' [MALICIOUS_HOOK]';
      setCurrentContent(tampered);
    }
  };

  const handleResetContent = () => {
    setCurrentContent(originalContent);
  };

  const copyHash = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isTampered = originalContent !== currentContent;
  const hashDiff = calculateHexBitDifference(originalHash, currentHash);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-7 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Terminal className="w-4 h-4" />
            Packet Tracer Simulation: Slide 6 & 10 (File & Data Integrity)
          </div>
          <h3 className="text-xl font-bold text-slate-100 mt-1">
            Cryptographic Hash & HMAC Verification Lab
          </h3>
          <p className="text-sm text-slate-400 mt-0.5">
            Experiment with SHA-256 hashes, shared secret HMACs, and the Avalanche Effect during unauthorized data tampering.
          </p>
        </div>

        {/* View Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('hashing')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'hashing'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Hash className="w-3.5 h-3.5" />
            SHA-256 Hashing
          </button>
          <button
            onClick={() => setActiveTab('hmac')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'hmac'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            HMAC Secret Key
          </button>
          <button
            onClick={() => setActiveTab('packet_tracer')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'packet_tracer'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            PT 10.10 Guide
          </button>
        </div>
      </div>

      {activeTab !== 'packet_tracer' ? (
        <div className="space-y-6">
          {/* Preset Selector & Quick Tamper Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Target File:</span>
              <div className="flex gap-1.5">
                {PRESET_FILES.map((file, idx) => (
                  <button
                    key={file.name}
                    onClick={() => handleSelectPreset(idx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                      selectedFileIdx === idx
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 font-semibold'
                        : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {file.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleTamperOneChar}
                className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/50 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                Simulate Tampering (1 Byte Edit)
              </button>
              {isTampered && (
                <button
                  onClick={handleResetContent}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-all flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  Restore
                </button>
              )}
            </div>
          </div>

          {/* HMAC Key Input (if active) */}
          {activeTab === 'hmac' && (
            <div className="p-3 bg-slate-950 border border-purple-500/40 rounded-xl">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono text-purple-400 font-bold flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5" />
                  Shared Secret HMAC Key (Packet Tracer Part 3):
                </label>
                <span className="text-[11px] text-slate-500 font-mono">Both sender & receiver must share this key</span>
              </div>
              <input
                type="text"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                className="w-full bg-slate-900 border border-purple-500/50 text-purple-200 font-mono text-xs rounded-lg p-2 focus:ring-1 focus:ring-purple-400 focus:outline-none"
                placeholder="Enter secret key..."
              />
            </div>
          )}

          {/* Live Content Editor Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Original File Payload */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Golden Source Payload (Original)
                </div>
                <span className="text-[11px] text-slate-500 font-mono">
                  {originalContent.length} bytes
                </span>
              </div>
              <textarea
                readOnly
                value={originalContent}
                className="w-full flex-1 min-h-[120px] bg-slate-900/60 border border-slate-800 text-slate-300 font-mono text-xs p-3 rounded-lg resize-none focus:outline-none"
              />
              <div className="mt-3 pt-3 border-t border-slate-800/80">
                <div className="text-[11px] text-slate-400 font-mono mb-1">
                  Expected SHA-256 Digest:
                </div>
                <div className="flex items-center justify-between bg-slate-900 p-2 rounded border border-slate-800 text-[11px] font-mono text-emerald-400 break-all select-all">
                  <span>{originalHash || 'computing...'}</span>
                  <button onClick={() => copyHash(originalHash)} className="ml-2 text-slate-400 hover:text-slate-200">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Current / Transmitted File Payload */}
            <div className={`bg-slate-950/80 border rounded-xl p-4 flex flex-col transition-all ${
              isTampered ? 'border-rose-500/60 ring-1 ring-rose-500/30' : 'border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className={`flex items-center gap-1.5 text-xs font-mono font-semibold ${
                  isTampered ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {isTampered ? <AlertTriangle className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                  Received / Current Payload (Editable)
                </div>
                <span className="text-[11px] text-slate-500 font-mono">
                  {currentContent.length} bytes
                </span>
              </div>
              <textarea
                value={currentContent}
                onChange={(e) => setCurrentContent(e.target.value)}
                className="w-full flex-1 min-h-[120px] bg-slate-900/90 border border-slate-700 text-cyan-200 font-mono text-xs p-3 rounded-lg resize-none focus:ring-1 focus:ring-cyan-500 focus:outline-none"
                placeholder="Edit text to test real-time avalanche effect..."
              />
              <div className="mt-3 pt-3 border-t border-slate-800/80">
                <div className="text-[11px] text-slate-400 font-mono mb-1">
                  Calculated {activeTab === 'hmac' ? 'HMAC-SHA256' : 'SHA-256'} Digest:
                </div>
                <div className={`flex items-center justify-between p-2 rounded border text-[11px] font-mono break-all select-all ${
                  isTampered
                    ? 'bg-rose-950/40 border-rose-500/60 text-rose-300'
                    : 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300'
                }`}>
                  <span>{activeTab === 'hmac' ? currentHMAC : currentHash}</span>
                  <button onClick={() => copyHash(activeTab === 'hmac' ? currentHMAC : currentHash)} className="ml-2 text-slate-400 hover:text-slate-200">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Verification Status Banner & Avalanche Metrics */}
          <div className={`p-4 rounded-xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all ${
            isTampered
              ? 'bg-rose-950/40 border-rose-500/70 text-rose-200'
              : 'bg-emerald-950/40 border-emerald-500/70 text-emerald-200'
          }`}>
            <div className="flex items-start gap-3">
              {isTampered ? (
                <AlertTriangle className="w-6 h-6 text-rose-400 mt-0.5 shrink-0 animate-pulse" />
              ) : (
                <Check className="w-6 h-6 text-emerald-400 mt-0.5 shrink-0" />
              )}
              <div>
                <h4 className="font-bold text-sm">
                  {isTampered ? 'INTEGRITY BREACH DETECTED!' : 'DATA INTEGRITY VERIFIED (NO TAMPERING)'}
                </h4>
                <p className="text-xs opacity-90 mt-0.5">
                  {isTampered
                    ? 'The computed cryptographic digest does NOT match the golden digest. The file has been altered in transit or storage.'
                    : 'The computed hash exactly matches the golden source. Data is accurate, consistent, and trustworthy.'}
                </p>
              </div>
            </div>

            {/* Avalanche Effect Metric */}
            {isTampered && (
              <div className="bg-slate-950/90 px-4 py-2 rounded-lg border border-rose-500/40 text-center shrink-0">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Avalanche Effect</div>
                <div className="text-lg font-mono font-bold text-rose-400">
                  {hashDiff.percentage}% Bits Flipped
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  ({hashDiff.diffBits} / {hashDiff.totalBits} bits changed)
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Packet Tracer 10.10 Guide */
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <h4 className="font-bold text-sm text-cyan-300 mb-2 font-mono">
              Packet Tracer 10.10: File and Data Integrity Checks Walkthrough
            </h4>
            <p className="text-slate-400 leading-relaxed mb-3">
              This lab matches the official Cisco Packet Tracer exercise covering three core stages of operational integrity.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
                <div className="font-bold text-cyan-400 font-mono mb-1">Part 1: Recover Files</div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Following a simulated cyber attack on an enterprise file server, restore files from offline backup media and inspect for unauthorized modifications.
                </p>
              </div>

              <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
                <div className="font-bold text-emerald-400 font-mono mb-1">Part 2: Hashing to Verify</div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Run hash calculation commands (e.g. `sha256sum sensitive.txt`) to compare file digests against the trusted golden manifest.
                </p>
              </div>

              <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
                <div className="font-bold text-purple-400 font-mono mb-1">Part 3: Using HMAC</div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Apply Hash-based Message Authentication Codes with a shared secret key to authenticate both message integrity and sender origin.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
