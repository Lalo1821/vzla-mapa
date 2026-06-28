-- Extensiones
create extension if not exists postgis;
create extension if not exists pgcrypto;

-- Tipos controlados
do $$ begin
  create type response_kind as enum
    ('rescue_team','aid_center','medical','habitability','other');
exception when duplicate_object then null; end $$;

do $$ begin
  create type confidence_level as enum
    ('reported','corroborated','stale');
exception when duplicate_object then null; end $$;

-- Puntos de respuesta (equipos / acopio / médico / habitabilidad)
create table if not exists response_points (
  id              uuid primary key default gen_random_uuid(),
  geom            geometry(Point, 4326) not null,
  kind            response_kind not null,
  org             text,
  country         text,
  activity        text,
  source_url      text,
  posted_at       timestamptz not null,
  last_confirmed  timestamptz not null default now(),
  decay_hours     int not null default 12,
  confidence      confidence_level not null default 'reported',
  status          text not null default 'active',
  notes           text,
  created_at      timestamptz not null default now()
);

-- Cola de moderación (Fase 1/2)
create table if not exists submissions (
  id            uuid primary key default gen_random_uuid(),
  raw_text      text,
  source_url    text,
  parsed        jsonb,
  state         text not null default 'pending',
  submitted_at  timestamptz not null default now(),
  reviewed_by   uuid,
  reviewed_at   timestamptz
);

-- Índices
create index if not exists idx_response_points_geom
  on response_points using gist (geom);
create index if not exists idx_response_points_posted
  on response_points (posted_at desc);
create index if not exists idx_response_points_kind
  on response_points (kind);

-- Frescura: marca puntos viejos como stale (invocado por cron en Fase 3)
create or replace function mark_stale_points() returns void as $$
begin
  update response_points
  set confidence = 'stale'
  where status = 'active'
    and confidence <> 'stale'
    and now() > posted_at + (decay_hours || ' hours')::interval;
end;
$$ language plpgsql;

-- RLS: lectura pública, escritura bloqueada hasta Fase 1
alter table response_points enable row level security;
alter table submissions enable row level security;

create policy "public read active points"
  on response_points for select
  using (status = 'active');
