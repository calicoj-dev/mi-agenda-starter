import { readFile } from "node:fs/promises";
import path from "node:path";

// Lee un archivo de supabase/sql para mostrarlo en pantalla con un botón de copiar.
export async function leerSql(archivo: string): Promise<string> {
  return readFile(path.join(process.cwd(), "supabase", "sql", archivo), "utf8");
}
