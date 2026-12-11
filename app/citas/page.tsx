import Link from "next/link";
import { redirect } from "next/navigation";
import { AvisoConectarSupabase, AvisoCrearTabla } from "@/components/pasos";
import { supabaseConectado } from "@/lib/config";
import { faltaLaTabla } from "@/lib/errores";
import { fechaBonita, hoy, sumarDias } from "@/lib/fechas";
import { crearCliente } from "@/lib/supabase/server";
import { agregarCita, borrarCita } from "./acciones";

type Cita = { id: string; fecha: string; hora: string; servicio: string | null; clientes: { nombre: string } | null };

export default async function Citas() {
  if (!supabaseConectado()) return <AvisoConectarSupabase />;
  const supabase = await crearCliente();
  const { data: sesion } = await supabase.auth.getUser();
  if (!sesion.user) redirect("/login");

  const desde = hoy();
  const hasta = sumarDias(desde, 7);
  const { data, error } = await supabase
    .from("citas")
    .select("id, fecha, hora, servicio, clientes(nombre)")
    .gte("fecha", desde)
    .lt("fecha", hasta)
    .order("fecha")
    .order("hora");
  if (faltaLaTabla(error)) return <AvisoCrearTabla tabla="citas" archivo="02_citas.sql" />;

  const { data: clientes } = await supabase.from("clientes").select("id, nombre").order("nombre");
  const citas = (data ?? []) as unknown as Cita[];

  // Agrupa las citas por día.
  const porDia = new Map<string, Cita[]>();
  for (const c of citas) porDia.set(c.fecha, [...(porDia.get(c.fecha) ?? []), c]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Citas de esta semana</h1>

      {(clientes ?? []).length === 0 ? (
        <p className="tarjeta text-sm">
          Primero agrega un cliente en <Link href="/clientes" className="text-teal-700 underline">Clientes</Link>.
        </p>
      ) : (
        <form action={agregarCita} className="tarjeta grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="etiqueta" htmlFor="cliente_id">Cliente</label>
            <select className="campo" id="cliente_id" name="cliente_id" required>
              {(clientes ?? []).map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="etiqueta" htmlFor="fecha">Fecha</label>
            <input className="campo" id="fecha" name="fecha" type="date" defaultValue={desde} required />
          </div>
          <div>
            <label className="etiqueta" htmlFor="hora">Hora</label>
            <input className="campo" id="hora" name="hora" type="time" required />
          </div>
          <div className="sm:col-span-2">
            <label className="etiqueta" htmlFor="servicio">Servicio</label>
            <input className="campo" id="servicio" name="servicio" placeholder="Corte, entrenamiento, asesoría…" />
          </div>
          <div className="sm:col-span-2"><button className="boton">Agendar cita</button></div>
        </form>
      )}

      {error && <p className="text-sm text-red-700">Error: {error.message}</p>}

      {porDia.size === 0 ? (
        <p className="text-sm text-stone-500">No tienes citas en los próximos 7 días.</p>
      ) : (
        [...porDia.entries()].map(([fecha, lista]) => (
          <section key={fecha}>
            <h2 className="mb-2 text-sm font-semibold capitalize text-stone-600">
              {fecha === desde ? "Hoy · " : ""}{fechaBonita(fecha)}
            </h2>
            <ul className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
              {lista.map((c) => (
                <li key={c.id} className="flex items-center gap-4 px-4 py-3">
                  <span className="w-14 font-mono text-sm">{c.hora.slice(0, 5)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{c.clientes?.nombre ?? "—"}</p>
                    {c.servicio && <p className="text-sm text-stone-500">{c.servicio}</p>}
                  </div>
                  <form action={borrarCita.bind(null, c.id)}>
                    <button className="text-sm text-red-700 hover:underline">Cancelar</button>
                  </form>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
