import { redirect } from "next/navigation";
import { AvisoConectarSupabase } from "@/components/pasos";
import { supabaseConectado } from "@/lib/config";
import { usuarioActual } from "@/lib/supabase/server";

// Página de inicio: te lleva al siguiente paso que te falta.
export default async function Inicio() {
  if (!supabaseConectado()) return <AvisoConectarSupabase />;
  const usuario = await usuarioActual();
  redirect(usuario ? "/clientes" : "/login");
}
