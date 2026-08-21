import React, { useState } from 'react';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar, AppMode } from './components/Navbar';
import { ModuleView } from './components/ModuleView';
import { QuizView } from './components/QuizView';
import { FlashcardView } from './components/FlashcardView';
import { LabHubView } from './components/LabHubView';
import { SummaryView } from './components/SummaryView';
import { Shield, BookOpen, ExternalLink, Terminal } from 'lucide-react';

function AppContent() {
  const [currentMode, setCurrentMode] = useState<AppMode>('modules');
  const [targetQuizId, setTargetQuizId] = useState<string>('10.1');

  const handleStartQuiz = (topicId: string) => {
    setTargetQuizId(topicId);
    setCurrentMode('quizzes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartExam = () => {
    setTargetQuizId('mastery-exam');
    setCurrentMode('quizzes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToTopic = (topicId: string) => {
    setCurrentMode('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navigation */}
      <Navbar currentMode={currentMode} onSelectMode={setCurrentMode} />

      {/* Main Content View Switcher */}
      <main className="flex-1 pb-16">
        {currentMode === 'modules' && (
          <ModuleView onStartQuiz={handleStartQuiz} />
        )}
        {currentMode === 'quizzes' && (
          <QuizView
            initialTopicId={targetQuizId}
            onNavigateToTopic={handleNavigateToTopic}
          />
        )}
        {currentMode === 'flashcards' && <FlashcardView />}
        {currentMode === 'labs' && <LabHubView />}
        {currentMode === 'summary' && (
          <SummaryView
            onStartExam={handleStartExam}
            onNavigateToTopic={handleNavigateToTopic}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="font-mono font-semibold text-slate-300">
              Cisco Endpoint Security (ESec) • Module 10
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-500">
              Cybersecurity Principles, Practices, and Processes
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 font-mono">
            <span className="flex items-center gap-1 text-cyan-400/80">
              <Terminal className="w-3.5 h-3.5" />
              Slides 1–32 Complete Curriculum
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AppContent />
    </ProgressProvider>
  );
}
