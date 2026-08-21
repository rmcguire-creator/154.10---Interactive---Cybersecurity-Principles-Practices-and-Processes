import React, { useState } from 'react';
import { Send, ShieldCheck, Eye, Lock, Radio, Cable, Disc, Check, AlertTriangle, ArrowRight } from 'lucide-react';

export const TransitThreatSimulatorLab: React.FC = () => {
  const [medium, setMedium] = useState<'wired' | 'wireless' | 'sneakernet'>('wireless');
  const [encryption, setEncryption] = useState<'none' | 'tls' | 'vpn_ipsec'>('none');
  const [mutualAuth, setMutualAuth] = useState(false);
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmittedPacket, setTransmittedPacket] = useState<string | null>(null);

  const payloadText = 'CONFIDENTIAL_SSN: 998-12-4410 | ACC: $74,000';

  const handleTransmit = () => {
    setIsTransmitting(true);
    setTransmittedPacket(null);
    setTimeout(() => {
      setIsTransmitting(false);
      if (encryption === 'none') {
        setTransmittedPacket(payloadText);
      } else if (encryption === 'tls') {
        setTransmittedPacket('TLSv1.3_ENCRYPTED_GCM_PAYLOAD: e8b9a1c0d4f7... [CIPHERTEXT]');
      } else {
        setTransmittedPacket('IPSEC_ESP_TUNNEL_PAYLOAD: 7f3b8901ccde992... [DOUBLE_ENCRYPTED]');
      }
    }, 700);
  };

  const isSniffable = encryption === 'none' && medium !== 'sneakernet';
  const isManInTheMiddleVulnerable = !mutualAuth && encryption !== 'vpn_ipsec';

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-7 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Radio className="w-4 h-4" />
            Interactive Lab: Slides 15–17 (Data in Transit & Packet Security)
          </div>
          <h3 className="text-xl font-bold text-slate-100 mt-1">
            Data in Transit: Transmission & Threat Simulator
          </h3>
          <p className="text-sm text-slate-400 mt-0.5">
            Test how transmission media (Wired, Wireless, Sneaker Net) interact with encryption (SSL, VPN/IPsec) and Mutual Authentication.
          </p>
        </div>
      </div>

      {/* Control Dials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Transmission Medium */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
          <label className="block text-xs font-mono text-cyan-400 font-bold uppercase mb-2">
            1. Transmission Medium (Slide 15)
          </label>
          <div className="space-y-2">
            <button
              onClick={() => setMedium('wireless')}
              className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                medium === 'wireless'
                  ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-cyan-400" />
                <span>Wireless (Radio Waves / Wi-Fi)</span>
              </div>
            </button>

            <button
              onClick={() => setMedium('wired')}
              className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                medium === 'wired'
                  ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <Cable className="w-4 h-4 text-blue-400" />
                <span>Wired (Copper / Fiber LAN/WAN)</span>
              </div>
            </button>

            <button
              onClick={() => setMedium('sneakernet')}
              className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                medium === 'sneakernet'
                  ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <Disc className="w-4 h-4 text-purple-400" />
                <span>Sneaker Net (Removable Media)</span>
              </div>
            </button>
          </div>
        </div>

        {/* Confidentiality Safeguard */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
          <label className="block text-xs font-mono text-purple-400 font-bold uppercase mb-2">
            2. Confidentiality Layer (Slide 17)
          </label>
          <div className="space-y-2">
            <button
              onClick={() => setEncryption('none')}
              className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                encryption === 'none'
                  ? 'bg-rose-950/60 border-rose-500 text-rose-200 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>Plaintext (Unencrypted HTTP)</span>
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            </button>

            <button
              onClick={() => setEncryption('tls')}
              className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                encryption === 'tls'
                  ? 'bg-purple-950/60 border-purple-500 text-purple-200 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>SSL / TLS Encryption</span>
              <Lock className="w-3.5 h-3.5 text-purple-400" />
            </button>

            <button
              onClick={() => setEncryption('vpn_ipsec')}
              className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                encryption === 'vpn_ipsec'
                  ? 'bg-purple-950/60 border-purple-500 text-purple-200 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>VPN with IPsec Tunnel</span>
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          </div>
        </div>

        {/* Availability & Authenticity Safeguard */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <label className="block text-xs font-mono text-emerald-400 font-bold uppercase mb-2">
              3. Availability & Auth (Slide 17)
            </label>
            <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 mb-3">
              <label className="flex items-start gap-2 text-xs text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mutualAuth}
                  onChange={(e) => setMutualAuth(e.target.checked)}
                  className="mt-0.5 rounded border-slate-700 text-cyan-500 focus:ring-cyan-500"
                />
                <div>
                  <span className="font-semibold text-emerald-400">Mutual Authentication</span>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    User authenticates to server AND server authenticates to user.
                  </p>
                </div>
              </label>
            </div>
          </div>

          <button
            onClick={handleTransmit}
            disabled={isTransmitting}
            className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-md"
          >
            <Send className="w-3.5 h-3.5" />
            {isTransmitting ? 'Transmitting Packet...' : 'Transmit Test Packet'}
          </button>
        </div>
      </div>

      {/* Real-time Network Interception Display */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono text-cyan-400 uppercase font-bold flex items-center gap-1.5">
            <Eye className="w-4 h-4" />
            Network Sniffer / Interceptor View (Wireshark Emulation)
          </span>
          <span className="text-[11px] text-slate-500 font-mono">
            Protocol: {encryption === 'none' ? 'HTTP (TCP 80)' : encryption === 'tls' ? 'HTTPS (TCP 443)' : 'ESP (IP Protocol 50)'}
          </span>
        </div>

        {/* Packet Data */}
        <div className="bg-slate-900/90 rounded-lg border border-slate-800 p-4 font-mono text-xs mb-4">
          <div className="text-slate-500 text-[11px] mb-1">Captured Payload on Wire/Air:</div>
          <div className={`p-2.5 rounded ${
            isSniffable
              ? 'bg-rose-950/40 border border-rose-500/50 text-rose-300 select-all'
              : 'bg-emerald-950/40 border border-emerald-500/50 text-emerald-300'
          }`}>
            {transmittedPacket ? (
              transmittedPacket
            ) : (
              <span className="text-slate-500 italic">Click &ldquo;Transmit Test Packet&rdquo; above to simulate network traffic...</span>
            )}
          </div>
        </div>

        {/* Security Assessment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {/* Confidentiality Status */}
          <div className={`p-3 rounded-lg border ${
            isSniffable
              ? 'bg-rose-950/30 border-rose-900/60 text-rose-200'
              : 'bg-emerald-950/30 border-emerald-900/60 text-emerald-200'
          }`}>
            <div className="font-bold flex items-center gap-1.5 mb-1 font-mono">
              {isSniffable ? <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> : <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
              Confidentiality
            </div>
            <div className="text-[11px] text-slate-300">
              {isSniffable
                ? 'COMPROMISED: Cleartext packet is fully readable by eavesdroppers.'
                : 'PROTECTED: Cryptographic tunnel conceals all sensitive payload data.'}
            </div>
          </div>

          {/* Integrity Status */}
          <div className={`p-3 rounded-lg border ${
            encryption === 'none'
              ? 'bg-amber-950/30 border-amber-900/60 text-amber-200'
              : 'bg-emerald-950/30 border-emerald-900/60 text-emerald-200'
          }`}>
            <div className="font-bold flex items-center gap-1.5 mb-1 font-mono">
              {encryption === 'none' ? <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> : <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
              Integrity Check
            </div>
            <div className="text-[11px] text-slate-300">
              {encryption === 'none'
                ? 'VULNERABLE: Packets can be injected or altered without detection.'
                : 'VERIFIED: HMAC and TLS digests guarantee zero in-flight tampering.'}
            </div>
          </div>

          {/* Availability & Spoofing */}
          <div className={`p-3 rounded-lg border ${
            isManInTheMiddleVulnerable
              ? 'bg-amber-950/30 border-amber-900/60 text-amber-200'
              : 'bg-emerald-950/30 border-emerald-900/60 text-emerald-200'
          }`}>
            <div className="font-bold flex items-center gap-1.5 mb-1 font-mono">
              {isManInTheMiddleVulnerable ? <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> : <Check className="w-3.5 h-3.5 text-emerald-400" />}
              Mutual Verification
            </div>
            <div className="text-[11px] text-slate-300">
              {mutualAuth
                ? 'SECURE: Two-way certificate handshake blocks Man-in-the-Middle spoofing.'
                : 'ONE-WAY ONLY: Vulnerable to rogue server impersonation.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
