create table if not exists public.love_notes (
  id bigint generated always as identity primary key,
  content text not null check (char_length(content) <= 1000),
  created_at timestamptz not null default now()
);

alter table public.love_notes enable row level security;
