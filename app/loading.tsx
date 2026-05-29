export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />

        <h1 className="mt-6 text-2xl font-bold">Завантаження</h1>

        <p className="mt-2 text-sm text-slate-400">
          Loading...
        </p>
      </section>
    </main>
  );
}

