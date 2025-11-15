-- Creates the join_watchlist collection used by the Join Watchlist modal
create extension if not exists "pgcrypto";

create table if not exists public.join_watchlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default timezone('utc', now()),
  full_name text not null,
  email text not null,
  phone text,
  website text,
  job_title text,
  company text,
  experience text,
  service_interest text,
  engagement_type text,
  motivation text,
  goals text,
  ai_experience text,
  projects text,
  metadata jsonb not null default '{}'::jsonb,
  status text not null default 'pending'
);

grant insert, select on public.join_watchlist to anon;

grant all privileges on public.join_watchlist to service_role;

alter table public.join_watchlist enable row level security;

create policy if not exists "Allow anonymous inserts" on public.join_watchlist
  for insert
  with check (true);

create policy if not exists "Allow authenticated reads" on public.join_watchlist
  for select
  using (auth.role() = 'authenticated');
