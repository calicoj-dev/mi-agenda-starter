-- Paso: crear la tabla de clientes.
-- Pega todo este texto en Supabase → SQL Editor → Run.
-- Se ejecuta una sola vez. Si dice «already exists», la tabla ya está creada: sigue adelante.

create table if not exists public.clientes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nombre     text not null,
  telefono   text,
  notas      text,
  creado_en  timestamptz not null default now()
);

-- Permiso para usar la tabla desde la app, solo con la sesión iniciada. Las reglas de abajo deciden qué filas.
grant select, insert, update, delete on public.clientes to authenticated;

-- La regla de seguridad: cada usuario ve y cambia SOLO sus propios clientes.
alter table public.clientes enable row level security;

create policy "ver mis clientes" on public.clientes
  for select using (user_id = (select auth.uid()));

create policy "crear mis clientes" on public.clientes
  for insert with check (user_id = (select auth.uid()));

create policy "editar mis clientes" on public.clientes
  for update using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "borrar mis clientes" on public.clientes
  for delete using (user_id = (select auth.uid()));
