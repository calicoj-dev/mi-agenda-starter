import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/config";

// Cliente de Supabase para páginas y acciones del servidor. Usa la sesión del usuario (cookies).
export async function crearCliente() {
  const almacen = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => almacen.getAll(),
      setAll: (lista) => {
        try {
          lista.forEach(({ name, value, options }) => almacen.set(name, value, options));
        } catch {
          // Llamado desde una página (no una acción): el middleware ya renueva la sesión.
        }
      },
    },
  });
}

export async function usuarioActual() {
  const supabase = await crearCliente();
  const { data } = await supabase.auth.getUser();
  return data.user;
}
