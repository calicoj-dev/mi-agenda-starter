# Mi Agenda

Tu app de clientes y citas. Plantilla del taller **Certidemy Presenta: Automatiza con Claude**.

## Publicarla en 3 pasos

1. **Crea un proyecto en [Supabase](https://supabase.com)** (gratis). En *Authentication → Sign In / Providers*,
   sección **User Signups**, desactiva **Confirm email** y pulsa **Save changes** (para la clase).
2. **Pulsa este botón** y pega los dos valores que te pide: la **URL** (en la página de inicio de tu proyecto de
   Supabase, botón *Copy*) y la **Publishable key** (en *Project Settings → API Keys*). Nunca uses la *Secret key*.
   Si acabas de crear tu cuenta de Vercel y ves una página vacía, vuelve aquí y pulsa el botón otra vez:

   [![Publicar en Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fcalicoj-dev%2Fmi-agenda-starter&project-name=mi-agenda&repository-name=mi-agenda&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY&envDescription=La%20URL%20y%20la%20Publishable%20key%20de%20tu%20proyecto%20de%20Supabase&envLink=https%3A%2F%2Fsupabase.com%2Fdashboard%2Fproject%2F_%2Fsettings%2Fapi-keys)

3. **Abre tu enlace.** La app te dice qué paso sigue: crear tu cuenta, crear la tabla de clientes…

## Cambiarla con Claude

Abre **tu** repositorio `mi-agenda` en Claude Code y pídele cambios en español. Las reglas que Claude sigue están en [`AGENTS.md`](AGENTS.md).

## ¿Cómo va mi instalación?

Abre `https://TU-ENLACE.vercel.app/api/estado`.
