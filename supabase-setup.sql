-- Run this once in Supabase: open your project, choose SQL Editor, paste everything, press Run.
-- It creates the table that stores follower quotes.

create table if not exists public.submissions (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  mood       text not null check (mood in ('sea','grit','friendship','memories','healing','focus','worth','dreams')),
  quote      text not null check (char_length(quote) between 8 and 280),
  handle     text not null check (handle ~ '^[A-Za-z0-9._]{2,24}$'),
  agreed     boolean not null default true,
  status     text not null default 'new'
);

-- The same account sending the exact same quote twice is stored once.
create unique index if not exists submissions_handle_quote_uniq
  on public.submissions (lower(handle), md5(lower(quote)));

-- Lock the table. With row level security on and no policies, the public key can neither
-- read nor write. Only the site's server functions (using the service role key) can.
alter table public.submissions enable row level security;
revoke all on public.submissions from anon, authenticated;
