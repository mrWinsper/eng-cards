export type SessionDifficulty = 'word' | 'mixed' | 'sentence';

export interface Word {
  id: string;
  userId: string;
  original: string;
  translation: string;
  contextSentence?: string | null;
  phonetic?: string | null;
  imageUrl?: string | null;
  source: 'manual' | 'camera' | 'import';
  difficulty: number;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: string;
  lastReviewedAt?: string | null;
  createdAt: string;
}

export interface SessionState {
  score: number;
  streak: number;
  multiplier: number;
  difficulty: SessionDifficulty;
}

export interface SessionAnswerResult {
  score: number;
  streak: number;
  multiplier: number;
}
