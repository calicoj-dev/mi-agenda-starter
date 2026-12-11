import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { crearCliente } from "@/lib/supabase/server";
import { borrarCliente, guardarCliente } from "../acciones";

export default async function EditarCliente({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await crearCliente();
  const { data: sesion } = await supabase.auth.getUser();
  if (!sesion.user) redirect("/login");

  // Gracias a la regla de seguridad, un cliente de otra persona simplemente no aparece.
  const { data: cliente } = await supabase.from("clientes").select("id, nombre, telefono, notas").eq("id", id).maybeSingle();
  if (!cliente) notFound();

  return (
    <div className="space-y-6">
      <Link href="/clientes" className="text-sm text-teal-700 hover:underline">← Clientes</Link>
      <h1 className="text-2xl font-semibold">Editar cliente</h1>
      <form action={guardarCliente.bind(null, id)} className="tarjeta space-y-3">
        <div>
          <label className="etiqueta" htmlFor="nombre">Nombre</label>
          <input className="campo" id="nombre" name="nombre" defaultValue={cliente.nombre} required />
        </div>
        <div>
          <label className="etiqueta" htmlFor="telefono">Teléfono</label>
          <input className="campo" id="telefono" name="telefono" type="tel" defaultValue={cliente.telefono ?? ""} />
        </div>
        <div>
          <label className="etiqueta" htmlFor="notas">Notas</label>
          <input className="campo" id="notas" name="notas" defaultValue={cliente.notas ?? ""} />
        </div>
        <button className="boton">Guardar</button>
      </form>
      <form action={borrarCliente.bind(null, id)}>
        <button className="text-sm text-red-700 hover:underline">Borrar este cliente</button>
      </form>
    </div>
  );
}
