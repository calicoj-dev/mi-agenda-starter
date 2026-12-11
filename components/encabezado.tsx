import Link from "next/link";
import { cerrarSesion } from "@/app/login/acciones";
import { NOMBRE_APP } from "@/lib/config";

// Menú superior. Para agregar una sección nueva, agrega un elemento a SECCIONES.
const SECCIONES = [
  { href: "/citas", nombre: "Citas" },
  { href: "/clientes", nombre: "Clientes" },
];

export function Encabezado({ correo }: { correo?: string }) {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-4 px-4 py-3">
        <Link href="/" className="font-semibold text-teal-800">{NOMBRE_APP}</Link>
        {correo && (
          <nav className="flex gap-3 text-sm">
            {SECCIONES.map((s) => (
              <Link key={s.href} href={s.href} className="text-stone-600 hover:text-stone-900">{s.nombre}</Link>
            ))}
          </nav>
        )}
        {correo && (
          <form action={cerrarSesion} className="ml-auto flex items-center gap-3 text-sm">
            <span className="hidden text-stone-500 sm:inline">{correo}</span>
            <button className="text-stone-600 underline hover:text-stone-900">Salir</button>
          </form>
        )}
      </div>
    </header>
  );
}
