export interface Subtopic {
  id: string;
  title: string;
  slideRef: string;
  content: string[];
  keyTerms?: { term: string; definition: string }[];
  incidentExample?: string;
  bestPractices?: string[];
  interactiveLabId?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  slideRef: string;
}

export interface TopicModule {
  id: string;
  number: string;
  title: string;
  objective: string;
  slides: string;
  subtopics: Subtopic[];
  quiz: QuizQuestion[];
  labId?: string;
}

export interface Flashcard {
  id: string;
  topicId: string;
  term: string;
  category: 'Principles' | 'Data States' | 'Countermeasures' | 'Storage' | 'Protocols & Standards';
  definition: string;
  context: string;
  slideRef: string;
}

export interface UserProgress {
  completedTopics: string[]; // topic IDs
  completedSubtopics: string[]; // subtopic IDs
  bookmarkedSubtopics: string[];
  quizScores: Record<string, { score: number; total: number; passed: boolean; completedAt: string }>;
  masteredFlashcards: string[]; // flashcard IDs
  needsReviewFlashcards: string[];
  lastVisitedTopicId: string;
}
