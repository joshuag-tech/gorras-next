-- Pedidos sin iniciar sesion (invitados): user_id queda vacio.
-- Solo los pedidos con user_id aparecen en "Mis pedidos".
alter table public.pedidos alter column user_id drop not null;
create index if not exists pedidos_tel_created_idx on public.pedidos (telefono, created_at desc);
