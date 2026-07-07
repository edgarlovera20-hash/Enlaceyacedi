import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-semibold">Yacedi Verify</h1>
      <p className="max-w-md text-slate-400">
        Plataforma inteligente de expedientes de Enlace Yacedi. El panel de administración está en
        construcción (Fase 1 — Fundación).
      </p>
      <Link
        href="/login"
        className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-500"
      >
        Ir a inicio de sesión
      </Link>
    </main>
  );
}
