import React, { useState } from 'react';
import { TOPIC_MODULES } from '../data/chapterData';
import { useProgress } from '../context/ProgressContext';
import { Bookmark, CheckCircle2, ChevronRight, ChevronLeft, Target, Shield, BookOpen, AlertTriangle, Lightbulb, PlayCircle } from 'lucide-react';
import { CubeExplorerLab } from './labs/CubeExplorerLab';
import { HashIntegrityLab } from './labs/HashIntegrityLab';
import { StorageArchitectureLab } from './labs/StorageArchitectureLab';
import { TransitThreatSimulatorLab } from './labs/TransitThreatSimulatorLab';
import { PasswordPolicyLab } from './labs/PasswordPolicyLab';
import { ThreatDefenseMatrixLab } from './labs/ThreatDefenseMatrixLab';

interface ModuleViewProps {
  onStartQuiz: (topicId: string) => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({ onStartQuiz }) => {
  const {
    progress,
    toggleCompleteSubtopic,
    toggleBookmarkSubtopic,
    setLastVisitedTopic,
  } = useProgress();

  const [activeTopicId, setActiveTopicId] = useState<string>(
    progress.lastVisitedTopicId || TOPIC_MODULES[0].id
  );
  const [activeSubtopicId, setActiveSubtopicId] = useState<string | null>(null);

  const currentTopic = TOPIC_MODULES.find((m) => m.id === activeTopicId) || TOPIC_MODULES[0];
  const topicIndex = TOPIC_MODULES.findIndex((m) => m.id === activeTopicId);

  const handleSelectTopic = (id: string) => {
    setActiveTopicId(id);
    setActiveSubtopicId(null);
    setLastVisitedTopic(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevTopic = () => {
    if (topicIndex > 0) {
      handleSelectTopic(TOPIC_MODULES[topicIndex - 1].id);
    }
  };

  const handleNextTopic = () => {
    if (topicIndex < TOPIC_MODULES.length - 1) {
      handleSelectTopic(TOPIC_MODULES[topicIndex + 1].id);
    }
  };

  // Helper to render interactive lab by lab id
  const renderInlineLab = (labId?: string) => {
    switch (labId) {
      case 'cube-explorer':
        return <CubeExplorerLab />;
      case 'hash-verifier':
        return <HashIntegrityLab />;
      case 'storage-comparator':
        return <StorageArchitectureLab />;
      case 'transit-simulator':
        return <TransitThreatSimulatorLab />;
      case 'password-checker':
        return <PasswordPolicyLab />;
      case 'threat-defense-matrix':
        return <ThreatDefenseMatrixLab />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar: Curriculum Navigation Hierarchy */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sticky top-20 shadow-xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                Curriculum Hierarchy
              </span>
              <span className="text-[11px] text-slate-500 font-mono">Module 10</span>
            </div>

            {/* Topics List */}
            <div className="space-y-2.5">
              {TOPIC_MODULES.map((topic) => {
                const isActive = topic.id === activeTopicId;
                const completedInTopic = topic.subtopics.filter((st) =>
                  progress.completedSubtopics.includes(st.id)
                ).length;
                const isFullyComplete = completedInTopic === topic.subtopics.length;
                const quizScore = progress.quizScores[topic.id];

                return (
                  <div
                    key={topic.id}
                    className={`rounded-xl border transition-all ${
                      isActive
                        ? 'bg-slate-950/90 border-cyan-500/70 ring-1 ring-cyan-500/40 shadow-lg'
                        : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    {/* Topic Header Accordion / Item */}
                    <button
                      id={`topic-nav-${topic.id}`}
                      onClick={() => handleSelectTopic(topic.id)}
                      className="w-full text-left p-3 flex items-start justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-cyan-400">
                            {topic.number}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">
                            {topic.slides}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5 leading-snug">
                          {topic.title}
                        </h4>
                      </div>

                      <div className="flex flex-col items-end shrink-0">
                        {isFullyComplete ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <span className="text-[10px] font-mono text-slate-500">
                            {completedInTopic}/{topic.subtopics.length}
                          </span>
                        )}
                        {quizScore && (
                          <span className={`text-[10px] font-mono mt-1 ${quizScore.passed ? 'text-emerald-400' : 'text-amber-400'}`}>
                            Quiz: {quizScore.score}/{quizScore.total}
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Subtopics Nested List (When active) */}
                    {isActive && (
                      <div className="px-3 pb-3 pt-1 border-t border-slate-800/80 space-y-1">
                        {topic.subtopics.map((st) => {
                          const isDone = progress.completedSubtopics.includes(st.id);
                          const isBookmarked = progress.bookmarkedSubtopics.includes(st.id);
                          const isSelectedSubtopic = activeSubtopicId === st.id;

                          return (
                            <button
                              key={st.id}
                              id={`subtopic-nav-${st.id}`}
                              onClick={() => {
                                setActiveSubtopicId(st.id);
                                const el = document.getElementById(`subtopic-card-${st.id}`);
                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }}
                              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-all ${
                                isSelectedSubtopic
                                  ? 'bg-cyan-950/60 text-cyan-300 font-medium'
                                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                              }`}
                            >
                              <div className="flex items-center gap-2 truncate">
                                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isDone ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                                <span className="truncate">{st.title}</span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                {isBookmarked && <Bookmark className="w-3 h-3 text-cyan-400 fill-cyan-400" />}
                                <span className="text-[10px] font-mono text-slate-500">{st.slideRef}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Quiz Action */}
            <div className="mt-4 pt-3 border-t border-slate-800">
              <button
                id="sidebar-start-quiz-btn"
                onClick={() => onStartQuiz(currentTopic.id)}
                className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-4 h-4" />
                Test Knowledge: {currentTopic.number} Quiz
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area: Topic Stream */}
        <main className="lg:col-span-8 space-y-6">
          {/* Topic Hero / Objective Header Card */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-mono font-bold">
                  TOPIC {currentTopic.number}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {currentTopic.slides}
                </span>
              </div>

              <button
                id="topic-header-quiz-btn"
                onClick={() => onStartQuiz(currentTopic.id)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <PlayCircle className="w-3.5 h-3.5 text-cyan-400" />
                Take Topic Quiz
              </button>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-2">
              {currentTopic.title}
            </h2>

            <div className="mt-4 p-3.5 bg-slate-950/70 border border-slate-800/80 rounded-xl flex items-start gap-3">
              <Target className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
                  Official Topic Objective
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-relaxed">
                  {currentTopic.objective}
                </div>
              </div>
            </div>
          </div>

          {/* Subtopic Cards Stream (Slide by Slide) */}
          <div className="space-y-6">
            {currentTopic.subtopics.map((st) => {
              const isDone = progress.completedSubtopics.includes(st.id);
              const isBookmarked = progress.bookmarkedSubtopics.includes(st.id);

              return (
                <div
                  key={st.id}
                  id={`subtopic-card-${st.id}`}
                  className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-lg transition-all hover:border-slate-700/80 space-y-4"
                >
                  {/* Subtopic Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-0.5 bg-slate-950 border border-slate-800 text-cyan-400 text-xs font-mono font-bold rounded-md">
                        {st.slideRef}
                      </span>
                      <h3 className="text-lg font-bold text-slate-100">
                        {st.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Bookmark Button */}
                      <button
                        title="Bookmark this subtopic"
                        onClick={() => toggleBookmarkSubtopic(st.id)}
                        className={`p-2 rounded-lg border text-xs transition-all flex items-center gap-1.5 ${
                          isBookmarked
                            ? 'bg-cyan-950/80 border-cyan-500/80 text-cyan-300'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-cyan-400' : ''}`} />
                        <span className="hidden sm:inline">{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                      </button>

                      {/* Mark Completed Toggle */}
                      <button
                        id={`mark-complete-${st.id}`}
                        onClick={() => toggleCompleteSubtopic(st.id)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all flex items-center gap-1.5 ${
                          isDone
                            ? 'bg-emerald-950/80 border-emerald-500/80 text-emerald-300'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 ${isDone ? 'text-emerald-400' : ''}`} />
                        <span>{isDone ? 'Completed' : 'Mark as Read'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Bullet Content Stream */}
                  <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {st.content.map((para, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5">
                        <span className="text-cyan-400 font-mono mt-1 shrink-0">•</span>
                        <span>{para}</span>
                      </div>
                    ))}
                  </div>

                  {/* Key Terms Chips */}
                  {st.keyTerms && st.keyTerms.length > 0 && (
                    <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" />
                        Key Terminology:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {st.keyTerms.map((kt, kIdx) => (
                          <div key={kIdx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80">
                            <div className="font-mono font-bold text-xs text-slate-200">{kt.term}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5 leading-normal">{kt.definition}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Real-World Incident Example Callout */}
                  {st.incidentExample && (
                    <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-900/50 flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="text-xs text-amber-200/90 leading-relaxed">
                        <span className="font-mono font-bold text-amber-400 uppercase mr-1">Case Study:</span>
                        {st.incidentExample}
                      </div>
                    </div>
                  )}

                  {/* Defense & Best Practices Callout */}
                  {st.bestPractices && st.bestPractices.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-1.5">
                      <div className="text-xs font-mono font-bold text-emerald-400 uppercase flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" />
                        Cybersecurity Defense Best Practices
                      </div>
                      <ul className="space-y-1 text-xs text-emerald-200/90">
                        {st.bestPractices.map((bp, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="text-emerald-400 font-mono">✓</span>
                            <span>{bp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Inline Interactive Lab Embed */}
                  {st.interactiveLabId && (
                    <div className="pt-3">
                      {renderInlineLab(st.interactiveLabId)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Topic Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={handlePrevTopic}
              disabled={topicIndex === 0}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-300 text-xs font-semibold rounded-xl border border-slate-800 flex items-center gap-1.5 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Topic
            </button>

            <button
              onClick={handleNextTopic}
              disabled={topicIndex === TOPIC_MODULES.length - 1}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md"
            >
              Next Topic
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
