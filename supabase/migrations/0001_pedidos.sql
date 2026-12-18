-- Pedidos de la tienda, a nombre del usuario de WorkOS (user_id = id de WorkOS).
-- Solo el servidor (secret key) accede a esta tabla.
create table if not exists public.pedidos (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  user_email text,
  nombre text not null,
  telefono text not null,
  ciudad text not null,
  direccion text not null,
  notas text,
  items jsonb not null,
  subtotal integer not null,
  envio integer not null,
  total integer not null,
  estado text not null default 'pendiente' check (estado in ('pendiente','cancelado')),
  created_at timestamptz not null default now()
);

create index if not exists pedidos_user_created_idx on public.pedidos (user_id, created_at desc);

-- RLS activado y SIN politicas: anon/authenticated no pueden leer ni escribir.
alter table public.pedidos enable row level security;
revoke all on table public.pedidos from anon, authenticated;
