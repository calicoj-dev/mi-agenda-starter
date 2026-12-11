-- Paso: crear la tabla de citas.
-- Pega todo este texto en Supabase → SQL Editor → Run.

create table if not exists public.citas (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  cliente_id  uuid not null references public.clientes (id) on delete cascade,
  fecha       date not null,
  hora        time not null,
  servicio    text,
  notas       text,
  creado_en   timestamptz not null default now()
);

alter table public.citas enable row level security;

-- Cada usuario ve y cambia SOLO sus citas, y solo puede citar a SUS clientes.
drop policy if exists "ver mis citas" on public.citas;
create policy "ver mis citas" on public.citas
  for select using (user_id = (select auth.uid()));

drop policy if exists "crear mis citas" on public.citas;
create policy "crear mis citas" on public.citas
  for insert with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.clientes c where c.id = cliente_id and c.user_id = (select auth.uid()))
  );

drop policy if exists "editar mis citas" on public.citas;
create policy "editar mis citas" on public.citas
  for update using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.clientes c where c.id = cliente_id and c.user_id = (select auth.uid()))
  );

drop policy if exists "borrar mis citas" on public.citas;
create policy "borrar mis citas" on public.citas
  for delete using (user_id = (select auth.uid()));
