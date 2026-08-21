import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { TOPIC_MODULES, COMPREHENSIVE_MASTERY_EXAM } from '../data/chapterData';
import { QuizQuestion } from '../types/curriculum';
import { useProgress } from '../context/ProgressContext';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Award, ChevronRight, BookOpen, AlertCircle } from 'lucide-react';

interface QuizViewProps {
  initialTopicId?: string;
  onNavigateToTopic?: (topicId: string) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ initialTopicId, onNavigateToTopic }) => {
  const { progress, saveQuizScore } = useProgress();
  const [selectedQuizId, setSelectedQuizId] = useState<string>(initialTopicId || '10.1');
  
  // Active quiz session state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  // Determine questions list
  const isMasteryExam = selectedQuizId === 'mastery-exam';
  const currentTopic = TOPIC_MODULES.find((m) => m.id === selectedQuizId);
  const questions: QuizQuestion[] = isMasteryExam
    ? COMPREHENSIVE_MASTERY_EXAM
    : currentTopic?.quiz || [];

  const quizTitle = isMasteryExam
    ? 'Module 10 Comprehensive Mastery Exam'
    : `Topic ${currentTopic?.number} Quiz: ${currentTopic?.title}`;

  const pastScore = progress.quizScores[selectedQuizId];

  const handleSelectAnswer = (questionId: string, optionKey: 'A' | 'B' | 'C' | 'D') => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  const handleSwitchQuiz = (quizId: string) => {
    setSelectedQuizId(quizId);
    setSelectedAnswers({});
    setSubmitted(false);
    setScore(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitQuiz = () => {
    let totalScore = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        totalScore++;
      }
    });

    const total = questions.length;
    setScore(totalScore);
    setSubmitted(true);
    saveQuizScore(selectedQuizId, totalScore, total);

    const isPassed = (totalScore / total) >= 0.75;
    if (isPassed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#3b82f6', '#10b981', '#f59e0b'],
      });
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setScore(null);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const isAllAnswered = answeredCount === questions.length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Quiz Selector Navigation Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4" />
            Knowledge Assessments & Quizzes
          </span>
          <span className="text-xs text-slate-400 font-mono">Passing grade: 75%</span>
        </div>

        {/* Tabs for Each Quiz */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TOPIC_MODULES.map((t) => {
            const isCurrent = selectedQuizId === t.id;
            const record = progress.quizScores[t.id];
            return (
              <button
                key={t.id}
                id={`quiz-selector-${t.id}`}
                onClick={() => handleSwitchQuiz(t.id)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isCurrent
                    ? 'bg-cyan-950/80 border-cyan-500 text-cyan-200 shadow-md ring-1 ring-cyan-500/50'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    Quiz {t.number}
                  </span>
                  {record && (
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      record.passed ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'
                    }`}>
                      {record.score}/{record.total}
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-300 truncate mt-1">{t.title}</div>
              </button>
            );
          })}

          {/* Final Mastery Exam Button */}
          <button
            id="quiz-selector-mastery-exam"
            onClick={() => handleSwitchQuiz('mastery-exam')}
            className={`p-3 rounded-xl border text-left transition-all ${
              isMasteryExam
                ? 'bg-gradient-to-tr from-cyan-950 to-blue-950 border-cyan-400 text-cyan-200 shadow-md ring-1 ring-cyan-400'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-amber-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                Mastery Exam
              </span>
              {progress.quizScores['mastery-exam'] && (
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  progress.quizScores['mastery-exam'].passed ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'
                }`}>
                  {progress.quizScores['mastery-exam'].score}/{progress.quizScores['mastery-exam'].total}
                </span>
              )}
            </div>
            <div className="text-xs text-slate-300 truncate mt-1">15 Questions Final</div>
          </button>
        </div>
      </div>

      {/* Quiz Banner & Scoring Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase font-bold">
            {isMasteryExam ? 'END-OF-CHAPTER CERTIFICATION PREP' : 'TOPIC KNOWLEDGE CHECK'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">
            {quizTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {questions.length} questions • Instant feedback with Cisco slide references
          </p>
        </div>

        {/* Live Score Display if Submitted */}
        {submitted && score !== null && (
          <div className={`p-4 rounded-xl border flex items-center gap-3 shrink-0 ${
            (score / questions.length) >= 0.75
              ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200'
              : 'bg-amber-950/70 border-amber-500 text-amber-200'
          }`}>
            <Award className="w-8 h-8 shrink-0 text-cyan-400" />
            <div>
              <div className="text-[11px] font-mono uppercase font-bold">
                {(score / questions.length) >= 0.75 ? 'PASSED (CONGRATS!)' : 'NEEDS REVIEW'}
              </div>
              <div className="text-2xl font-mono font-bold">
                {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Questions Stream */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
          const userAnswer = selectedAnswers[q.id];
          const isCorrect = userAnswer === q.correctAnswer;

          return (
            <div
              key={q.id}
              id={`question-card-${q.id}`}
              className={`bg-slate-900/80 border rounded-2xl p-5 sm:p-6 shadow-lg transition-all ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-500/50 bg-emerald-950/10'
                    : 'border-rose-500/50 bg-rose-950/10'
                  : 'border-slate-800'
              }`}
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-md bg-slate-950 border border-slate-800 text-cyan-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-100 leading-snug">
                    {q.question}
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-slate-500 shrink-0 px-2 py-0.5 bg-slate-950 rounded border border-slate-800">
                  {q.slideRef}
                </span>
              </div>

              {/* Options A, B, C, D */}
              <div className="space-y-2.5 mb-4">
                {q.options.map((opt) => {
                  const isSelected = userAnswer === opt.key;
                  const isThisCorrect = opt.key === q.correctAnswer;

                  let optStyle = 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900';

                  if (submitted) {
                    if (isThisCorrect) {
                      optStyle = 'bg-emerald-950/70 border-emerald-500 text-emerald-200 font-medium';
                    } else if (isSelected && !isThisCorrect) {
                      optStyle = 'bg-rose-950/70 border-rose-500 text-rose-200';
                    } else {
                      optStyle = 'bg-slate-950/30 border-slate-900 text-slate-500 opacity-60';
                    }
                  } else if (isSelected) {
                    optStyle = 'bg-cyan-950/80 border-cyan-500 text-cyan-200 font-medium ring-1 ring-cyan-500/50';
                  }

                  return (
                    <button
                      key={opt.key}
                      id={`opt-${q.id}-${opt.key}`}
                      onClick={() => handleSelectAnswer(q.id, opt.key)}
                      disabled={submitted}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-3 transition-all ${optStyle}`}
                    >
                      <span className={`w-5 h-5 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        submitted && isThisCorrect
                          ? 'bg-emerald-500 text-slate-950'
                          : submitted && isSelected
                          ? 'bg-rose-500 text-white'
                          : isSelected
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-900 text-slate-400'
                      }`}>
                        {opt.key}
                      </span>
                      <span className="leading-relaxed">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Submitted Feedback & Detailed Explanation */}
              {submitted && (
                <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                  isCorrect
                    ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-200'
                    : 'bg-rose-950/40 border-rose-500/60 text-rose-200'
                }`}>
                  <div className="flex items-center gap-2 font-bold mb-1 font-mono uppercase">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        Correct! Option {q.correctAnswer}
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-400" />
                        Incorrect (Correct: Option {q.correctAnswer})
                      </>
                    )}
                  </div>
                  <p className="text-slate-300 mt-1">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quiz Submission & Retake Controls */}
      <div className="sticky bottom-4 z-30 bg-slate-950/95 backdrop-blur border border-slate-800 rounded-2xl p-4 shadow-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs font-mono text-slate-400">
          Answered: <span className="text-cyan-400 font-bold">{answeredCount}</span> of {questions.length}
        </div>

        <div className="flex items-center gap-3">
          {submitted ? (
            <button
              onClick={handleRetake}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Quiz
            </button>
          ) : (
            <button
              id="submit-quiz-btn"
              onClick={handleSubmitQuiz}
              disabled={!isAllAnswered}
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-xl shadow-lg transition-all flex items-center gap-2"
            >
              Submit & Check Answers
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          {!isMasteryExam && onNavigateToTopic && (
            <button
              onClick={() => onNavigateToTopic(selectedQuizId)}
              className="px-3 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs rounded-xl border border-slate-800 flex items-center gap-1.5 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Review Topic Material
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
