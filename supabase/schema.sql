-- StudySprint database schema.
-- Run this file one time in the Supabase SQL editor.

create table public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks (id) on delete cascade,
  front text not null,
  back text not null,
  box smallint not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_id_idx on public.cards (deck_id);

-- Row Level Security is on, and there are no policies on purpose.
-- Thus, the public Supabase key gives no access to the data.
alter table public.decks enable row level security;
alter table public.cards enable row level security;

-- The app server uses the secret key, which has the service_role role.
grant select, insert, update, delete on public.decks, public.cards to service_role;
