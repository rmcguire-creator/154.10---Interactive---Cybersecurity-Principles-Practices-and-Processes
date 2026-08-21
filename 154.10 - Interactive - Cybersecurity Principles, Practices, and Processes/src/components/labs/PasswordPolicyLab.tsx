import React, { useState } from 'react';
import { KeyRound, ShieldAlert, Check, AlertCircle, History, RefreshCw, Lock } from 'lucide-react';

const RECENT_PASSWORD_HISTORY = [
  'Winter2025!Cisco',
  'Spring2025#Network',
  'Summer2025$Security',
  'Autumn2025%Protect',
  'Secure#Endpoint1',
  'CiscoAdmin@2025',
  'CyberDefense*99',
  'FirewallRule#123',
  'Enterprise$Key88',
  'TokenVault!2025',
  'AlphaBravo#2026',
  'CurrentPassword@1',
];

export const PasswordPolicyLab: React.FC = () => {
  const [password, setPassword] = useState('MyCisco#Pass2026');
  const [historyList, setHistoryList] = useState<string[]>(RECENT_PASSWORD_HISTORY);
  const [lastChangedDaysAgo, setLastChangedDaysAgo] = useState(32);
  const [historyAlert, setHistoryAlert] = useState<string | null>(null);

  // Criteria checks (Slide 28)
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasDigit = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isExpired = lastChangedDaysAgo > 30;
  const isReusedInHistory = historyList.includes(password);

  const allComplexityPassed = hasMinLength && hasUppercase && hasLowercase && hasDigit && hasSpecial;
  const isFullyCompliant = allComplexityPassed && !isExpired && !isReusedInHistory;

  const handleApplyNewPassword = () => {
    if (isReusedInHistory) {
      setHistoryAlert(`Password rejected! "${password}" matches one of the 12 most recent passwords in history.`);
      return;
    }
    if (!allComplexityPassed) {
      setHistoryAlert('Password rejected! Does not meet complexity requirements.');
      return;
    }
    // Add to history (keep top 12)
    setHistoryList((prev) => [password, ...prev.slice(0, 11)]);
    setLastChangedDaysAgo(0);
    setHistoryAlert(`Password successfully updated and archived into 12-month history!`);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-7 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <KeyRound className="w-4 h-4" />
            Interactive Lab: Slide 28 (Cisco Security Standard Specification)
          </div>
          <h3 className="text-xl font-bold text-slate-100 mt-1">
            Password Standard Compliance & 12-Month History Auditor
          </h3>
          <p className="text-sm text-slate-400 mt-0.5">
            Test password complexity, mandatory 30-day rotation, and the 12-password historical reuse safeguard.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Password Input & Criteria Checklist */}
        <div className="lg:col-span-7 bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
          <div>
            <label className="block text-xs font-mono text-cyan-400 font-bold uppercase mb-1.5">
              Enter Password to Audit:
            </label>
            <div className="relative">
              <input
                type="text"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setHistoryAlert(null);
                }}
                className="w-full bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm rounded-lg p-3 pr-10 focus:ring-1 focus:ring-cyan-500 focus:outline-none"
                placeholder="Type password..."
              />
              <Lock className="w-4 h-4 text-slate-500 absolute right-3 top-3.5" />
            </div>
          </div>

          {/* Slide 28 Rule Checklist */}
          <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800 space-y-2.5">
            <div className="text-xs font-mono text-slate-400 uppercase font-bold mb-2">
              Slide 28 Standard Criteria Checklist:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className={`flex items-center gap-2 p-2 rounded-lg border ${
                hasMinLength ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/30 border-rose-900/60 text-rose-300'
              }`}>
                {hasMinLength ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                <span>Min Length (≥ 8 chars)</span>
              </div>

              <div className={`flex items-center gap-2 p-2 rounded-lg border ${
                hasUppercase ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/30 border-rose-900/60 text-rose-300'
              }`}>
                {hasUppercase ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                <span>Uppercase Letters (A-Z)</span>
              </div>

              <div className={`flex items-center gap-2 p-2 rounded-lg border ${
                hasLowercase ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/30 border-rose-900/60 text-rose-300'
              }`}>
                {hasLowercase ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                <span>Lowercase Letters (a-z)</span>
              </div>

              <div className={`flex items-center gap-2 p-2 rounded-lg border ${
                hasDigit ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/30 border-rose-900/60 text-rose-300'
              }`}>
                {hasDigit ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                <span>Alphanumeric Digits (0-9)</span>
              </div>

              <div className={`flex items-center gap-2 p-2 rounded-lg border ${
                hasSpecial ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/30 border-rose-900/60 text-rose-300'
              }`}>
                {hasSpecial ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                <span>Special Characters (!@#$%)</span>
              </div>

              <div className={`flex items-center gap-2 p-2 rounded-lg border ${
                !isReusedInHistory ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/30 border-rose-900/60 text-rose-300'
              }`}>
                {!isReusedInHistory ? <Check className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                <span>Not in 12-Month History</span>
              </div>
            </div>
          </div>

          {/* Age / Expiration Slider (Slide 28: Change Every 30 Days) */}
          <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-slate-400">PASSWORD AGE SIMULATOR:</span>
              <span className={`font-bold ${isExpired ? 'text-rose-400' : 'text-emerald-400'}`}>
                {lastChangedDaysAgo} Days Old {isExpired ? '(EXPIRED > 30 DAYS)' : '(VALID)'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              value={lastChangedDaysAgo}
              onChange={(e) => setLastChangedDaysAgo(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>Day 0 (Fresh)</span>
              <span className="text-cyan-400">Day 30 (Rotation Threshold)</span>
              <span>Day 90 (Overdue)</span>
            </div>
          </div>

          <button
            onClick={handleApplyNewPassword}
            className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Apply Password & Enforce 30-Day Rotation
          </button>

          {historyAlert && (
            <div className={`p-3 rounded-lg border text-xs font-mono ${
              historyAlert.includes('rejected')
                ? 'bg-rose-950/50 border-rose-500/70 text-rose-200'
                : 'bg-emerald-950/50 border-emerald-500/70 text-emerald-200'
            }`}>
              {historyAlert}
            </div>
          )}
        </div>

        {/* Right Column: 12-Password Historical Archive */}
        <div className="lg:col-span-5 bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5 text-xs font-mono text-purple-400 font-bold uppercase">
                <History className="w-4 h-4" />
                12-Month Password History ({historyList.length}/12)
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Slide 28 Rule</span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Users are prohibited from reusing any of the 12 most recent passwords across a 12-month period:
            </p>

            <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
              {historyList.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setPassword(item)}
                  className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 hover:border-slate-700 cursor-pointer transition-colors"
                >
                  <span className="truncate">{item}</span>
                  <span className="text-[10px] text-slate-500 shrink-0">Slot #{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
            <span className="font-bold text-cyan-400">Key Takeaway: </span>
            Standards enforce operational consistency so that no endpoint or employee account lapses into weak password hygiene.
          </div>
        </div>
      </div>
    </div>
  );
};
