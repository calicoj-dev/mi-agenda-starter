# Mi Agenda — instrucciones para el asistente de IA

Este archivo lo leen Claude Code, Codex, Antigravity y otros asistentes. Si cambias de herramienta, las reglas siguen igual.

## Con quién trabajas

La persona que te escribe está aprendiendo. No es programadora: es barbero, entrenadora, contador… Quiere una app
para sus clientes y sus citas.

- **Responde siempre en español sencillo.** La primera vez que uses una palabra técnica (tabla, commit, deploy,
  variable de entorno…), explícala en una frase.
- Haz **un cambio pequeño a la vez**. Si te piden algo grande, propón dividirlo y empieza por la primera parte.
- Al terminar cada cambio, di siempre: **1)** qué cambió, **2)** qué cambió en Supabase (o qué falta hacer allí, y
  exactamente qué), **3)** dónde verlo funcionando.

## Cómo está hecha la app

- Next.js (App Router) + TypeScript + Tailwind. Base de datos e inicio de sesión: Supabase. Publicación: Vercel.
- `app/clientes/` es **el ejemplo a copiar** para cualquier sección nueva: `page.tsx` (la pantalla),
  `acciones.ts` (guardar / editar / borrar), `[id]/page.tsx` (editar uno).
- `components/encabezado.tsx`: el menú. Una sección nueva se agrega a la lista `SECCIONES`.
- `components/pasos.tsx`: avisos de «falta un paso». `lib/config.ts`: nombre de la app y zona horaria.
- `supabase/sql/`: un archivo SQL numerado por cada tabla (`01_clientes.sql`, `02_...`).
- `app/api/estado/route.ts`: dice qué tablas existen. El instructor lo usa para ver el avance de la clase.

## Reglas

1. **Tabla nueva = archivo SQL nuevo** en `supabase/sql/`, con el siguiente número, copiando el patrón de
   `01_clientes.sql`: columna `user_id uuid not null default auth.uid()`, `enable row level security` y las cuatro
   reglas (ver, crear, editar, borrar) con `user_id = (select auth.uid())`. Si la tabla apunta a otra tabla del
   usuario (por ejemplo `cliente_id`), la regla de crear y editar también verifica que esa fila sea del usuario.
2. **Aplica el SQL tú mismo si tienes la herramienta de Supabase** (conector MCP de Supabase): antes de ejecutar,
   dile a la persona en qué proyecto lo vas a correr y qué va a cambiar; después, comprueba que la tabla existe.
   Guarda el SQL en `supabase/sql/` **siempre**, aunque ya lo hayas aplicado: es el registro de lo que se hizo.
   **Si no tienes la herramienta**, dile a la persona: «abre el archivo, cópialo, pégalo en Supabase → SQL Editor →
   Run». En los dos casos, la pantalla nueva debe mostrar `AvisoCrearTabla` mientras la tabla no exista (mira
   `app/clientes/page.tsx`) y la tabla se agrega a `TABLAS` en `app/api/estado/route.ts`.
3. **Nunca envíes `user_id` desde la app.** La base de datos lo pone sola.
4. **Nunca escribas claves ni contraseñas en el código.** Las claves viven en Vercel → Settings → Environment Variables.
5. **No instales paquetes nuevos** (npm) a menos que la persona lo pida y entienda por qué.
6. **No cambies** `middleware.ts`, `lib/supabase/` ni `app/login/` salvo que te lo pidan expresamente.
7. Textos de la app en español. Fechas y horas en la zona de `lib/config.ts`.
8. **Antes de guardar el cambio, ejecuta `npm run build`** y corrige cualquier error. Si el build falla, Vercel no
   publica nada.

## Cómo se publica un cambio

Trabaja en una rama (branch) y súbela (push). Vercel crea sola una **vista previa** con su propio enlace: dile a la
persona que la pruebe ahí. Cuando le guste, la persona fusiona (merge) el cambio en GitHub y Vercel lo publica en su
enlace principal en un minuto aproximadamente.
