"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { crearCliente } from "@/lib/supabase/server";

function datos(formulario: FormData) {
  return {
    nombre: String(formulario.get("nombre") ?? "").trim(),
    telefono: String(formulario.get("telefono") ?? "").trim() || null,
    notas: String(formulario.get("notas") ?? "").trim() || null,
  };
}

export async function agregarCliente(formulario: FormData) {
  const fila = datos(formulario);
  if (!fila.nombre) return;
  const supabase = await crearCliente();
  // No enviamos user_id: la base de datos lo pone sola con el usuario que inició sesión.
  await supabase.from("clientes").insert(fila);
  revalidatePath("/clientes");
}

export async function guardarCliente(id: string, formulario: FormData) {
  const fila = datos(formulario);
  if (!fila.nombre) return;
  const supabase = await crearCliente();
  await supabase.from("clientes").update(fila).eq("id", id);
  redirect("/clientes");
}

export async function borrarCliente(id: string) {
  const supabase = await crearCliente();
  await supabase.from("clientes").delete().eq("id", id);
  revalidatePath("/clientes");
  redirect("/clientes");
}
