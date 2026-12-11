"use server";

import { revalidatePath } from "next/cache";
import { crearCliente } from "@/lib/supabase/server";

export async function agregarCita(formulario: FormData) {
  const fila = {
    cliente_id: String(formulario.get("cliente_id") ?? ""),
    fecha: String(formulario.get("fecha") ?? ""),
    hora: String(formulario.get("hora") ?? ""),
    servicio: String(formulario.get("servicio") ?? "").trim() || null,
  };
  if (!fila.cliente_id || !fila.fecha || !fila.hora) return;
  const supabase = await crearCliente();
  await supabase.from("citas").insert(fila);
  revalidatePath("/citas");
}

export async function borrarCita(id: string) {
  const supabase = await crearCliente();
  await supabase.from("citas").delete().eq("id", id);
  revalidatePath("/citas");
}
