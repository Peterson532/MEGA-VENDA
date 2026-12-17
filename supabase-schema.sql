-- Execute no SQL Editor do seu projeto Supabase.
create table if not exists public.ml_connections (
  id text primary key,
  user_id bigint not null,
  access_token text not null,
  refresh_token text not null,
  token_type text,
  expires_at timestamptz,
  scope text,
  updated_at timestamptz default now()
);
create table if not exists public.ml_notifications (
  id bigint generated always as identity primary key,
  topic text,
  resource text,
  user_id bigint,
  application_id bigint,
  received_at timestamptz default now(),
  payload jsonb
);
alter table public.ml_connections enable row level security;
alter table public.ml_notifications enable row level security;
-- Não crie políticas públicas para essas tabelas. O backend usa a service role key.
