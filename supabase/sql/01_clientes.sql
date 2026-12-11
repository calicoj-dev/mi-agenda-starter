-- Paso: crear la tabla de clientes.
-- Pega todo este texto en Supabase → SQL Editor → Run.

create table if not exists public.clientes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nombre     text not null,
  telefono   text,
  notas      text,
  creado_en  timestamptz not null default now()
);

-- La regla de seguridad: cada usuario ve y cambia SOLO sus propios clientes.
alter table public.clientes enable row level security;

drop policy if exists "ver mis clientes" on public.clientes;
create policy "ver mis clientes" on public.clientes
  for select using (user_id = (select auth.uid()));

drop policy if exists "crear mis clientes" on public.clientes;
create policy "crear mis clientes" on public.clientes
  for insert with check (user_id = (select auth.uid()));

drop policy if exists "editar mis clientes" on public.clientes;
create policy "editar mis clientes" on public.clientes
  for update using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "borrar mis clientes" on public.clientes;
create policy "borrar mis clientes" on public.clientes
  for delete using (user_id = (select auth.uid()));
