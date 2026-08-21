import React from 'react';
import { Award, CheckCircle2, BookOpen, HelpCircle, Shield, ArrowRight, Sparkles, Check } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { TOPIC_MODULES } from '../data/chapterData';

interface SummaryViewProps {
  onStartExam: () => void;
  onNavigateToTopic: (topicId: string) => void;
}

const SUMMARY_POINTS_PART1 = [
  'Wired networks use cables (copper and fiber optic) to transmit data across LANs and WANs.',
  'The first dimension of the Cybersecurity Cube identifies the goals to protect cyberspace: Data Confidentiality, Data Integrity, and Data Availability (CIA Triad).',
  'The second dimension represents the three possible data states: Data in Transit, Data at Rest or in Storage, and Data in Process.',
  'The third dimension defines the pillars on which to base defenses: Technology, Policy and Practices, and People (education, training, awareness).',
  'Tokenization is a substitution technique that isolates data elements from other systems without using mathematical encryption, preserving data format and length for payment cards and databases.',
  'Rights management covers Digital Rights Management (DRM for copyrighted music, films, books) and Information Rights Management (IRM for email and organizational files).',
  'Types of sensitive information are categorized as Personal, Business, and Classified.',
  'Integrity is the accuracy, consistency, and trustworthiness of data across its entire lifecycle.',
  'Methods to ensure data integrity include hashing (SHA-256, HMAC), data validation checks, data consistency checks, and access controls.',
  'Availability ensures that information can be accessed whenever it is needed by authorized users.',
];

const SUMMARY_POINTS_PART2 = [
  'Information security requires data to be protected across all three states: at rest, in transit, and in process.',
  'Data is at rest when no user or process is accessing, requesting, or amending it (stored in DAS, RAID, NAS, SAN, or Cloud).',
  'Data in transit is data being transmitted; sneaker net uses removable media to physically move data between computers.',
  'Standard protocols such as IP and HTTP define the structure and formation of data packets and are open source / public.',
  'Data in process refers to data during initial input, modification/computation, or output delivery to presentation devices.',
  'Protection of data integrity starts with initial input; threats include mislabeling, format mismatches, and malfunctioning sensors.',
  'Software-based countermeasures include software firewalls, network & port scanners, protocol analyzers, vulnerability scanners, and host-based IDS (HIDS).',
  'An active security awareness program depends on the organization’s environment/network, threat level, and sensitivity of data held.',
  'A comprehensive security policy demonstrates organizational commitment and sets rules for expected behavior.',
  'Types of security policies include identification & authentication, password policies, acceptable use policies (AUP), remote access, network maintenance, and incident handling.',
];

export const SummaryView: React.FC<SummaryViewProps> = ({ onStartExam, onNavigateToTopic }) => {
  const { progress } = useProgress();

  const totalSubtopics = TOPIC_MODULES.reduce((acc, m) => acc + m.subtopics.length, 0);
  const completedSubtopics = progress.completedSubtopics.length;
  const isAllRead = completedSubtopics >= totalSubtopics;

  const examScore = progress.quizScores['mastery-exam'];
  const isCertified = examScore && examScore.passed;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-mono font-bold">
                10.4 SUMMARY & MASTERY
              </span>
              <span className="text-xs font-mono text-slate-400">Slides 30–32</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-2">
              Module 10: Summary & Course Completion
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
              Consolidate your mastery of the Cybersecurity Cube, Data States, Safeguards, and Policy Standards.
            </p>
          </div>

          {/* Exam Launch Card */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-cyan-500/50 text-center shrink-0 w-full md:w-auto shadow-lg">
            <div className="text-xs font-mono text-cyan-400 uppercase font-bold mb-1 flex items-center justify-center gap-1.5">
              <Award className="w-4 h-4" />
              Final Certification Exam
            </div>
            <div className="text-lg font-bold text-slate-100 mb-3">
              15 Comprehensive Questions
            </div>
            {examScore && (
              <div className={`text-xs font-mono mb-3 ${examScore.passed ? 'text-emerald-400' : 'text-amber-400'}`}>
                Score: {examScore.score}/{examScore.total} ({Math.round((examScore.score / examScore.total) * 100)}%)
              </div>
            )}
            <button
              id="summary-start-exam-btn"
              onClick={onStartExam}
              className="w-full px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {examScore ? 'Retake Mastery Exam' : 'Launch Mastery Exam'}
            </button>
          </div>
        </div>
      </div>

      {/* Certification Badge Banner if Passed */}
      {isCertified && (
        <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/60 shadow-lg flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base font-bold text-emerald-300 font-mono">
              CERTIFICATE OF MODULE MASTERY EARNED!
            </h4>
            <p className="text-xs text-slate-300 mt-0.5">
              You scored ≥ 75% on the Module 10 Comprehensive Mastery Exam. You have successfully demonstrated knowledge of Cisco Cybersecurity Principles, Practices, and Processes.
            </p>
          </div>
        </div>
      )}

      {/* Slide 31 & 32 Takeaways Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Slide 31: Core Principles & States */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase flex items-center gap-1.5">
              <Shield className="w-4 h-4" />
              What Did I Learn? (Slide 31)
            </span>
            <span className="text-[10px] font-mono text-slate-500">Principles & Cube</span>
          </div>

          <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
            {SUMMARY_POINTS_PART1.map((pt, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="text-cyan-400 font-mono mt-0.5 shrink-0">✓</span>
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slide 32: Countermeasures, Storage & Policies */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              What Did I Learn? (Slide 32)
            </span>
            <span className="text-[10px] font-mono text-slate-500">Storage & Policies</span>
          </div>

          <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
            {SUMMARY_POINTS_PART2.map((pt, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="text-purple-400 font-mono mt-0.5 shrink-0">✓</span>
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Jump to Sequential Topics */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="text-xs font-mono font-bold text-cyan-400 uppercase mb-3">
          Review Specific Chapter Modules:
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TOPIC_MODULES.map((t) => (
            <button
              key={t.id}
              onClick={() => onNavigateToTopic(t.id)}
              className="p-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-left transition-all flex items-center justify-between group"
            >
              <div>
                <div className="font-mono text-xs font-bold text-cyan-400">{t.number}</div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5">{t.title}</div>
                <div className="text-[10px] text-slate-500 font-mono">{t.slides}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
