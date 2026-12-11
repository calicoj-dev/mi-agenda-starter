import { BotonCopiar } from "@/components/boton-copiar";
import { leerSql } from "@/lib/sql";

// Pantallas que aparecen mientras falta un paso. Le dicen al alumno qué hacer a continuación.

export function AvisoConectarSupabase() {
  return (
    <div className="tarjeta border-amber-300 bg-amber-50">
      <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">Falta un paso</p>
      <h2 className="mt-1 text-lg font-semibold">Conecta tu base de datos</h2>
      <p className="mt-2 text-sm text-stone-700">
        La app está publicada, pero todavía no sabe cuál es tu proyecto de Supabase. En Vercel, abre tu proyecto →
        Settings → Environment Variables y agrega <code>NEXT_PUBLIC_SUPABASE_URL</code> y{" "}
        <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>. Luego ve a Deployments y pulsa Redeploy.
      </p>
    </div>
  );
}

export async function AvisoCrearTabla({ tabla, archivo }: { tabla: string; archivo: string }) {
  const sql = await leerSql(archivo);
  return (
    <div className="tarjeta border-amber-300 bg-amber-50">
      <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">Falta un paso</p>
      <h2 className="mt-1 text-lg font-semibold">Crea la tabla «{tabla}»</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-stone-700">
        <li>Copia el texto de abajo.</li>
        <li>En Supabase, abre <strong>SQL Editor</strong>, pégalo y pulsa <strong>Run</strong>.</li>
        <li>Vuelve aquí y recarga la página.</li>
      </ol>
      <div className="mt-4"><BotonCopiar texto={sql} etiqueta="Copiar SQL" /></div>
      <pre className="mt-4 max-h-72 overflow-auto rounded-lg bg-stone-900 p-4 text-xs text-stone-100">{sql}</pre>
      <p className="mt-2 text-xs text-stone-500">Archivo: supabase/sql/{archivo}</p>
    </div>
  );
}
