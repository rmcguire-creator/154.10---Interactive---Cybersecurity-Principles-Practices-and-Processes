import React, { useState, useEffect, useCallback } from 'react';
import { FLASHCARD_DECK } from '../data/chapterData';
import { useProgress } from '../context/ProgressContext';
import { Layers, Rotate3d, CheckCircle2, AlertCircle, ChevronLeft, ChevronRight, Shuffle, Filter, RotateCcw, Sparkles } from 'lucide-react';

const CATEGORIES = ['All', 'Principles', 'Data States', 'Countermeasures', 'Storage', 'Protocols & Standards'] as const;

export const FlashcardView: React.FC = () => {
  const { progress, setFlashcardStatus } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filterMode, setFilterMode] = useState<'all' | 'needsReview' | 'mastered'>('all');
  const [deck, setDeck] = useState(FLASHCARD_DECK);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Filter deck based on category and mastery
  useEffect(() => {
    let filtered = FLASHCARD_DECK;
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((c) => c.category === selectedCategory);
    }
    if (filterMode === 'needsReview') {
      filtered = filtered.filter((c) => progress.needsReviewFlashcards.includes(c.id));
    } else if (filterMode === 'mastered') {
      filtered = filtered.filter((c) => progress.masteredFlashcards.includes(c.id));
    }
    setDeck(filtered);
    setCurrentIdx(0);
    setIsFlipped(false);
  }, [selectedCategory, filterMode, progress.needsReviewFlashcards, progress.masteredFlashcards]);

  const currentCard = deck[currentIdx];

  const handleNext = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const handlePrev = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const handleShuffle = () => {
    setIsFlipped(false);
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIdx(0);
  };

  const handleToggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleToggleFlip();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleToggleFlip, handleNext, handlePrev]);

  const isMastered = currentCard && progress.masteredFlashcards.includes(currentCard.id);
  const isNeedsReview = currentCard && progress.needsReviewFlashcards.includes(currentCard.id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Flashcard Header & Category Filters */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              Module 10 Flashcards & Concept Mastery
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-emerald-400 font-bold">
              {progress.masteredFlashcards.length} Mastered
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-amber-400 font-bold">
              {progress.needsReviewFlashcards.length} Needs Review
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sub-filter & Shuffle Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                filterMode === 'all' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Cards ({deck.length})
            </button>
            <button
              onClick={() => setFilterMode('needsReview')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                filterMode === 'needsReview' ? 'bg-amber-950 text-amber-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Needs Review
            </button>
            <button
              onClick={() => setFilterMode('mastered')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                filterMode === 'mastered' ? 'bg-emerald-950 text-emerald-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mastered
            </button>
          </div>

          <button
            onClick={handleShuffle}
            className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs rounded-xl border border-slate-800 flex items-center gap-1.5 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle Cards
          </button>
        </div>
      </div>

      {/* Main Flashcard 3D Stage */}
      {deck.length > 0 && currentCard ? (
        <div className="space-y-6">
          {/* Card Counter & Progress */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>
              Card <strong className="text-cyan-400">{currentIdx + 1}</strong> of {deck.length}
            </span>
            <span className="text-slate-500">Spacebar or click to flip</span>
          </div>

          {/* 3D Interactive Card Container */}
          <div
            id="flashcard-active-card"
            onClick={handleToggleFlip}
            className="w-full min-h-[320px] sm:min-h-[360px] cursor-pointer relative select-none"
            style={{ perspective: '1200px' }}
          >
            <div
              className={`w-full h-full min-h-[320px] sm:min-h-[360px] rounded-3xl border transition-all duration-500 relative shadow-2xl flex flex-col justify-between p-6 sm:p-8 ${
                isFlipped
                  ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/40 border-cyan-500/60 ring-1 ring-cyan-500/40'
                  : 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Card Top Metadata */}
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 bg-slate-950 text-cyan-400 text-xs font-mono font-bold rounded-md border border-slate-800">
                  {currentCard.category}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500">
                    {currentCard.slideRef}
                  </span>
                  <div className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-cyan-400">
                    <Rotate3d className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Card Center Content */}
              <div className="py-6 text-center space-y-4">
                {!isFlipped ? (
                  // Front Face: Term & Prompt
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">
                      TERM / CONCEPT
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 leading-tight">
                      {currentCard.term}
                    </h3>
                    <div className="mt-4 text-xs font-mono text-cyan-400/80">
                      Click anywhere to reveal definition →
                    </div>
                  </div>
                ) : (
                  // Back Face: Definition & Context
                  <div className="space-y-3">
                    <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
                      OFFICIAL DEFINITION
                    </div>
                    <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                      {currentCard.definition}
                    </p>
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 text-xs text-slate-400 text-left">
                      <span className="font-bold text-cyan-400 font-mono mr-1">Context:</span>
                      {currentCard.context}
                    </div>
                  </div>
                )}
              </div>

              {/* Card Bottom Status */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs font-mono">
                <span className="text-slate-500">
                  Topic {currentCard.topicId}
                </span>

                <div className="flex items-center gap-2">
                  {isMastered && (
                    <span className="px-2 py-0.5 bg-emerald-950 border border-emerald-800 text-emerald-300 rounded text-[11px] font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Mastered
                    </span>
                  )}
                  {isNeedsReview && (
                    <span className="px-2 py-0.5 bg-amber-950 border border-amber-800 text-amber-300 rounded text-[11px] font-bold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Needs Review
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation & Mastery Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handlePrev}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl border border-slate-800 flex items-center gap-1.5 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Card
            </button>

            {/* Mastery Tagging Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                id="flashcard-needs-review-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setFlashcardStatus(currentCard.id, 'needsReview');
                  handleNext();
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                  isNeedsReview
                    ? 'bg-amber-950 text-amber-300 border-amber-600'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-amber-700 hover:text-amber-300'
                }`}
              >
                <AlertCircle className="w-3.5 h-3.5" />
                Needs Review
              </button>

              <button
                id="flashcard-mastered-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setFlashcardStatus(currentCard.id, 'mastered');
                  handleNext();
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
                  isMastered
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                    : 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/50'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Mastered!
              </button>
            </div>

            <button
              onClick={handleNext}
              className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md"
            >
              Next Card
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center bg-slate-900/80 border border-slate-800 rounded-3xl space-y-3">
          <Sparkles className="w-10 h-10 text-cyan-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-200">No cards in this filter</h3>
          <p className="text-xs text-slate-400">
            Try switching categories or selecting &ldquo;All Cards&rdquo; above.
          </p>
        </div>
      )}
    </div>
  );
};
