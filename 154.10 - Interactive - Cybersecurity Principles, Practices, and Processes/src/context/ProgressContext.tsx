import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProgress } from '../types/curriculum';

const LOCAL_STORAGE_KEY = 'cisco_module10_progress_v1';

const defaultProgress: UserProgress = {
  completedTopics: [],
  completedSubtopics: [],
  bookmarkedSubtopics: [],
  quizScores: {},
  masteredFlashcards: [],
  needsReviewFlashcards: [],
  lastVisitedTopicId: '10.1',
};

interface ProgressContextType {
  progress: UserProgress;
  toggleCompleteTopic: (topicId: string) => void;
  toggleCompleteSubtopic: (subtopicId: string) => void;
  toggleBookmarkSubtopic: (subtopicId: string) => void;
  saveQuizScore: (quizId: string, score: number, total: number) => void;
  setFlashcardStatus: (cardId: string, status: 'mastered' | 'needsReview') => void;
  setLastVisitedTopic: (topicId: string) => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved progress from localStorage', e);
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [progress]);

  const toggleCompleteTopic = (topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      return {
        ...prev,
        completedTopics: exists
          ? prev.completedTopics.filter((id) => id !== topicId)
          : [...prev.completedTopics, topicId],
      };
    });
  };

  const toggleCompleteSubtopic = (subtopicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedSubtopics.includes(subtopicId);
      return {
        ...prev,
        completedSubtopics: exists
          ? prev.completedSubtopics.filter((id) => id !== subtopicId)
          : [...prev.completedSubtopics, subtopicId],
      };
    });
  };

  const toggleBookmarkSubtopic = (subtopicId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedSubtopics.includes(subtopicId);
      return {
        ...prev,
        bookmarkedSubtopics: exists
          ? prev.bookmarkedSubtopics.filter((id) => id !== subtopicId)
          : [...prev.bookmarkedSubtopics, subtopicId],
      };
    });
  };

  const saveQuizScore = (quizId: string, score: number, total: number) => {
    const passed = (score / total) >= 0.75;
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [quizId]: {
          score,
          total,
          passed,
          completedAt: new Date().toISOString(),
        },
      },
    }));
  };

  const setFlashcardStatus = (cardId: string, status: 'mastered' | 'needsReview') => {
    setProgress((prev) => {
      const isMastered = status === 'mastered';
      const newMastered = isMastered
        ? Array.from(new Set([...prev.masteredFlashcards, cardId]))
        : prev.masteredFlashcards.filter((id) => id !== cardId);

      const newNeedsReview = !isMastered
        ? Array.from(new Set([...prev.needsReviewFlashcards, cardId]))
        : prev.needsReviewFlashcards.filter((id) => id !== cardId);

      return {
        ...prev,
        masteredFlashcards: newMastered,
        needsReviewFlashcards: newNeedsReview,
      };
    });
  };

  const setLastVisitedTopic = (topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      lastVisitedTopicId: topicId,
    }));
  };

  const resetAllProgress = () => {
    setProgress(defaultProgress);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toggleCompleteTopic,
        toggleCompleteSubtopic,
        toggleBookmarkSubtopic,
        saveQuizScore,
        setFlashcardStatus,
        setLastVisitedTopic,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
