import { createClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL, supabaseConectado } from "@/lib/config";

// Estado público de la instalación, para la vista del instructor. No devuelve ningún dato de clientes.
export const dynamic = "force-dynamic";
const TABLAS = ["clientes", "citas"];

export async function GET() {
  const estado: Record<string, unknown> = {
    app: "mi-agenda",
    version: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
    supabase: supabaseConectado(),
    tablas: {} as Record<string, boolean>,
  };
  if (supabaseConectado()) {
    const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
    const tablas: Record<string, boolean> = {};
    for (const t of TABLAS) {
      // GET y no HEAD: una respuesta HEAD no trae el código de error. 42501 = existe, pero pide iniciar sesión.
      const { error } = await supabase.from(t).select("id").limit(1);
      tablas[t] = !error || error.code === "42501";
    }
    estado.tablas = tablas;
  }
  return Response.json(estado, { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" } });
}
