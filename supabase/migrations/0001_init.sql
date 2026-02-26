-- Profiles table extends Supabase auth users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id),
  display_name text,
  native_language text default 'ru',
  target_language text default 'en',
  total_score int default 0,
  current_streak int default 0,
  longest_streak int default 0,
  words_learned int default 0,
  created_at timestamptz default now()
);

-- User dictionary
create table if not exists public.words (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  original text not null,
  translation text not null,
  context_sentence text,
  phonetic text,
  image_url text,
  source text default 'manual',
  difficulty int default 0,
  ease_factor float default 2.5,
  interval_days int default 0,
  repetitions int default 0,
  next_review_at timestamptz default now(),
  last_reviewed_at timestamptz,
  created_at timestamptz default now()
);

-- Card sessions analytics
create table if not exists public.card_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  score int default 0,
  words_reviewed int default 0,
  words_correct int default 0,
  max_streak int default 0,
  session_mode text default 'word',
  duration_seconds int,
  created_at timestamptz default now()
);

create index if not exists idx_words_user_review on public.words(user_id, next_review_at);
create index if not exists idx_words_user_id on public.words(user_id);
create index if not exists idx_sessions_user on public.card_sessions(user_id, created_at);

alter table public.profiles enable row level security;
alter table public.words enable row level security;
alter table public.card_sessions enable row level security;

create policy "Users see own profile" on public.profiles
  for all using (auth.uid() = id);

create policy "Users manage own words" on public.words
  for all using (auth.uid() = user_id);

create policy "Users see own sessions" on public.card_sessions
  for all using (auth.uid() = user_id);
