import { SessionAnswerResult, SessionDifficulty } from '../types';

const BASE_POINTS = 10;
const WRONG_PENALTY = 5;

const STREAK_MULTIPLIER_STEPS: Array<{ threshold: number; multiplier: number }> = [
  { threshold: 0, multiplier: 1 },
  { threshold: 3, multiplier: 1.5 },
  { threshold: 5, multiplier: 2 },
  { threshold: 10, multiplier: 3 },
  { threshold: 20, multiplier: 5 },
];

export function getMultiplierByStreak(streak: number): number {
  let current = 1;

  for (const step of STREAK_MULTIPLIER_STEPS) {
    if (streak >= step.threshold) {
      current = step.multiplier;
    }
  }

  return current;
}

export function getDifficultyByStreak(streak: number): SessionDifficulty {
  if (streak < 5) {
    return 'word';
  }

  if (streak <= 15) {
    return 'mixed';
  }

  return 'sentence';
}

export function applyCorrectAnswer(score: number, streak: number): SessionAnswerResult {
  const nextStreak = streak + 1;
  const multiplier = getMultiplierByStreak(nextStreak);
  const nextScore = score + BASE_POINTS * multiplier;

  return {
    score: nextScore,
    streak: nextStreak,
    multiplier,
  };
}

export function applyWrongAnswer(score: number): SessionAnswerResult {
  return {
    score: Math.max(0, score - WRONG_PENALTY),
    streak: 0,
    multiplier: 1,
  };
}
