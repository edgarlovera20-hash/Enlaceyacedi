export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-sm rounded-lg border border-slate-800 bg-slate-900 p-6">
        <h1 className="mb-1 text-xl font-semibold">Iniciar sesión</h1>
        <p className="mb-6 text-sm text-slate-400">
          El formulario de autenticación se conectará al backend en una fase posterior.
        </p>
        <form className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            Correo electrónico
            <input
              type="email"
              disabled
              className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-50 disabled:opacity-50"
              placeholder="usuario@enlaceyacedi.com"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Contraseña
            <input
              type="password"
              disabled
              className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-50 disabled:opacity-50"
              placeholder="••••••••"
            />
          </label>
          <button
            type="button"
            disabled
            className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white disabled:opacity-50"
          >
            Entrar (próximamente)
          </button>
        </form>
      </div>
    </main>
  );
}
