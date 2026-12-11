import type { Metadata } from "next";
import "./globals.css";
import { Encabezado } from "@/components/encabezado";
import { NOMBRE_APP, supabaseConectado } from "@/lib/config";
import { usuarioActual } from "@/lib/supabase/server";

// La app depende de la sesión de cada visitante: nunca se genera de antemano.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: NOMBRE_APP, description: "Mis clientes y mis citas" };

export default async function Layout({ children }: { children: React.ReactNode }) {
  const usuario = supabaseConectado() ? await usuarioActual() : null;
  return (
    <html lang="es">
      <body>
        <Encabezado correo={usuario?.email} />
        <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
