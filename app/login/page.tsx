import { AvisoConectarSupabase } from "@/components/pasos";
import { supabaseConectado } from "@/lib/config";
import { crearCuenta, entrar } from "./acciones";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!supabaseConectado()) return <AvisoConectarSupabase />;
  const { error } = await searchParams;
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-2xl font-semibold">Entrar</h1>
      <p className="mt-1 text-sm text-stone-600">Usa tu correo y una contraseña de al menos 6 caracteres.</p>
      {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <form className="tarjeta mt-6 space-y-4">
        <div>
          <label className="etiqueta" htmlFor="correo">Correo</label>
          <input className="campo" id="correo" name="correo" type="email" required autoComplete="email" />
        </div>
        <div>
          <label className="etiqueta" htmlFor="clave">Contraseña</label>
          <input className="campo" id="clave" name="clave" type="password" required minLength={6} autoComplete="current-password" />
        </div>
        <div className="flex gap-3">
          <button className="boton flex-1" formAction={entrar}>Entrar</button>
          <button className="boton-claro flex-1" formAction={crearCuenta}>Crear cuenta</button>
        </div>
      </form>
    </div>
  );
}
