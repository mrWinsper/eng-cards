import { Word } from '../types';

export interface UpdateSpacedRepetitionOptions {
  now?: Date;
}

function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

/**
 * Simplified SM-2 review update.
 * quality: 0-5 where 5 means perfect response and 0 means complete blackout.
 */
export function updateSpacedRepetition(
  word: Word,
  quality: number,
  options: UpdateSpacedRepetitionOptions = {}
): Word {
  if (!Number.isFinite(quality) || quality < 0 || quality > 5) {
    throw new Error('quality must be in range 0..5');
  }

  const now = options.now ?? new Date();
  let { easeFactor, intervalDays, repetitions } = word;

  if (quality >= 3) {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 3;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }

    repetitions += 1;
  } else {
    repetitions = 0;
    intervalDays = 0;
  }

  const qualityDelta = 5 - quality;
  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - qualityDelta * (0.08 + qualityDelta * 0.02))
  );

  return {
    ...word,
    easeFactor,
    intervalDays,
    repetitions,
    nextReviewAt: addDays(now, intervalDays).toISOString(),
    lastReviewedAt: now.toISOString(),
  };
}
