// Supabase responde con estos códigos cuando la tabla todavía no existe.
export function faltaLaTabla(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return error.code === "PGRST205" || error.code === "42P01" || /does not exist|could not find the table/i.test(error.message ?? "");
}
