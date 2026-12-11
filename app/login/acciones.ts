"use server";

import { redirect } from "next/navigation";
import { crearCliente } from "@/lib/supabase/server";

// Traduce los errores más comunes de Supabase a mensajes claros.
function mensaje(error: { message: string }): string {
  const m = error.message.toLowerCase();
  if (m.includes("invalid login")) return "Correo o contraseña incorrectos.";
  if (m.includes("already registered")) return "Ese correo ya tiene cuenta. Usa «Entrar».";
  if (m.includes("password")) return "La contraseña debe tener al menos 6 caracteres.";
  if (m.includes("email not confirmed")) return "Falta confirmar el correo. Desactiva «Confirm email» en Supabase (ver guía).";
  return error.message;
}

export async function entrar(formulario: FormData) {
  const supabase = await crearCliente();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formulario.get("correo") ?? ""),
    password: String(formulario.get("clave") ?? ""),
  });
  if (error) redirect(`/login?error=${encodeURIComponent(mensaje(error))}`);
  redirect("/");
}

export async function crearCuenta(formulario: FormData) {
  const supabase = await crearCliente();
  const { data, error } = await supabase.auth.signUp({
    email: String(formulario.get("correo") ?? ""),
    password: String(formulario.get("clave") ?? ""),
  });
  if (error) redirect(`/login?error=${encodeURIComponent(mensaje(error))}`);
  if (!data.session) {
    redirect(`/login?error=${encodeURIComponent("Cuenta creada, pero Supabase pide confirmar el correo. Desactiva «Confirm email» (ver guía) o revisa tu correo.")}`);
  }
  redirect("/");
}

export async function cerrarSesion() {
  const supabase = await crearCliente();
  await supabase.auth.signOut();
  redirect("/login");
}
