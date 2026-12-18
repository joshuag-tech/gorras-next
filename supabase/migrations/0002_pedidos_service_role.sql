-- Los proyectos nuevos de Supabase no dan permisos automáticos en tablas nuevas.
-- El servidor (secret key = service_role) necesita leer, crear y cancelar pedidos.
grant select, insert, update on table public.pedidos to service_role;
