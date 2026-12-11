import Link from "next/link";
import { redirect } from "next/navigation";
import { AvisoConectarSupabase, AvisoCrearTabla } from "@/components/pasos";
import { supabaseConectado } from "@/lib/config";
import { faltaLaTabla } from "@/lib/errores";
import { crearCliente } from "@/lib/supabase/server";
import { agregarCliente } from "./acciones";

type Cliente = { id: string; nombre: string; telefono: string | null; notas: string | null };

export default async function Clientes() {
  if (!supabaseConectado()) return <AvisoConectarSupabase />;
  const supabase = await crearCliente();
  const { data: sesion } = await supabase.auth.getUser();
  if (!sesion.user) redirect("/login");

  const { data, error } = await supabase.from("clientes").select("id, nombre, telefono, notas").order("nombre");
  if (faltaLaTabla(error)) return <AvisoCrearTabla tabla="clientes" archivo="01_clientes.sql" />;
  const clientes = (data ?? []) as Cliente[];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Clientes</h1>

      <form action={agregarCliente} className="tarjeta grid gap-3 sm:grid-cols-2">
        <div>
          <label className="etiqueta" htmlFor="nombre">Nombre</label>
          <input className="campo" id="nombre" name="nombre" required />
        </div>
        <div>
          <label className="etiqueta" htmlFor="telefono">Teléfono</label>
          <input className="campo" id="telefono" name="telefono" type="tel" placeholder="300 123 4567" />
        </div>
        <div className="sm:col-span-2">
          <label className="etiqueta" htmlFor="notas">Notas</label>
          <input className="campo" id="notas" name="notas" />
        </div>
        <div className="sm:col-span-2"><button className="boton">Agregar cliente</button></div>
      </form>

      {error && !faltaLaTabla(error) && <p className="text-sm text-red-700">Error: {error.message}</p>}

      {clientes.length === 0 ? (
        <p className="text-sm text-stone-500">Todavía no tienes clientes. Agrega el primero arriba.</p>
      ) : (
        <ul className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
          {clientes.map((c) => (
            <li key={c.id} className="flex items-center gap-4 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="font-medium">{c.nombre}</p>
                <p className="truncate text-sm text-stone-500">{[c.telefono, c.notas].filter(Boolean).join(" · ")}</p>
              </div>
              <Link href={`/clientes/${c.id}`} className="text-sm text-teal-700 hover:underline">Editar</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
