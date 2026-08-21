import React from 'react';
import { BookOpen, HelpCircle, Layers, Cpu, CheckCircle2, RotateCcw, Award } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { TOPIC_MODULES, FLASHCARD_DECK } from '../data/chapterData';

export type AppMode = 'modules' | 'quizzes' | 'flashcards' | 'labs' | 'summary';

interface NavbarProps {
  currentMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentMode, onSelectMode }) => {
  const { progress, resetAllProgress } = useProgress();

  // Calculate stats
  const totalSubtopics = TOPIC_MODULES.reduce((acc, m) => acc + m.subtopics.length, 0);
  const completedSubtopicsCount = progress.completedSubtopics.length;
  const progressPercent = Math.min(100, Math.round((completedSubtopicsCount / totalSubtopics) * 100));

  const masteredCardsCount = progress.masteredFlashcards.length;
  const totalCards = FLASHCARD_DECK.length;

  const passedQuizzes = (Object.values(progress.quizScores) as Array<{ passed?: boolean }>).filter((q) => q?.passed).length;

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all module progress, quiz scores, and flashcard mastery?')) {
      resetAllProgress();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/20">
              <Award className="w-5 h-5 font-bold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                  CISCO ESEC • MODULE 10
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-bold text-slate-100 truncate max-w-[200px] sm:max-w-md">
                Cybersecurity Principles, Practices, & Processes
              </h1>
            </div>
          </div>

          {/* Mode Switcher Navigation */}
          <nav className="hidden md:flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            <button
              id="nav-modules-btn"
              onClick={() => onSelectMode('modules')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentMode === 'modules'
                  ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Modules
            </button>

            <button
              id="nav-quizzes-btn"
              onClick={() => onSelectMode('quizzes')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentMode === 'quizzes'
                  ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Quizzes & Exam
              {passedQuizzes > 0 && (
                <span className="px-1.5 py-0.2 bg-slate-950 text-cyan-400 text-[10px] rounded-full font-mono">
                  {passedQuizzes}
                </span>
              )}
            </button>

            <button
              id="nav-flashcards-btn"
              onClick={() => onSelectMode('flashcards')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentMode === 'flashcards'
                  ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Flashcards
              <span className="text-[10px] font-mono text-slate-400">
                ({masteredCardsCount}/{totalCards})
              </span>
            </button>

            <button
              id="nav-labs-btn"
              onClick={() => onSelectMode('labs')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentMode === 'labs'
                  ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              Virtual Labs
            </button>

            <button
              id="nav-summary-btn"
              onClick={() => onSelectMode('summary')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentMode === 'summary'
                  ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Summary & Exam
            </button>
          </nav>

          {/* Right Action: Overall Progress & Reset */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Progress pill */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
              <div className="w-16 bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-cyan-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-mono text-cyan-400 font-bold">
                {progressPercent}%
              </span>
            </div>

            <button
              title="Reset progress"
              onClick={handleReset}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-lg border border-transparent hover:border-slate-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile View Navigation Bar */}
        <div className="flex md:hidden items-center justify-between overflow-x-auto py-2 border-t border-slate-800 gap-2">
          <button
            onClick={() => onSelectMode('modules')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 ${
              currentMode === 'modules' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'
            }`}
          >
            Modules
          </button>
          <button
            onClick={() => onSelectMode('quizzes')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 ${
              currentMode === 'quizzes' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'
            }`}
          >
            Quizzes
          </button>
          <button
            onClick={() => onSelectMode('flashcards')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 ${
              currentMode === 'flashcards' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'
            }`}
          >
            Cards ({masteredCardsCount}/{totalCards})
          </button>
          <button
            onClick={() => onSelectMode('labs')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 ${
              currentMode === 'labs' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'
            }`}
          >
            Labs
          </button>
          <button
            onClick={() => onSelectMode('summary')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 ${
              currentMode === 'summary' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'
            }`}
          >
            Summary
          </button>
        </div>
      </div>
    </header>
  );
};
