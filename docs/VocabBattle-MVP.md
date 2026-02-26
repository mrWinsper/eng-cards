# VocabBattle — MVP implementation brief

## Goal
Build a mobile app to grow vocabulary via camera OCR ingestion, flashcards with game mechanics, and profile progress tracking.

## Included in this repository
- TypeScript domain types for words and session state.
- Scoring utilities for streak, multiplier, and difficulty transitions.
- Simplified SM-2 spaced-repetition algorithm implementation.
- Initial Supabase SQL migration for schema, indexes, and RLS policies.

## Core product flows
1. **Dictionary tab**: list/search/filter words, add manually, and add from image OCR.
2. **Cards tab**: multiple-choice flashcards with swipe-to-confirm outcome.
3. **Profile tab**: totals, streak, activity chart, and recent sessions.

## Next engineering steps
1. Scaffold Expo Router app and tabs.
2. Add Supabase auth and row-level secured CRUD.
3. Implement OCR pipeline via Supabase Edge Function + Gemini 2.5 Flash.
4. Wire session engine to cards UI (Reanimated/Gesture Handler).
5. Add profile analytics queries and chart component.
