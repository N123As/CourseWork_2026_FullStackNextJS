import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-200">
          Student Mood Tracker
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          Веб-додаток для відстеження настрою та рівня стресу студентів
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Система дозволяє студентам фіксувати настрій, рівень стресу, енергію
          та особисті завдання, а також переглядати історію записів і базову
          статистику.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/login"
            className="rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-400"
          >
            Увійти
          </Link>

          <Link
            href="/register"
            className="rounded-xl border border-slate-600 px-6 py-3 font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            Зареєструватися
          </Link>

          <Link
            href="/dashboard"
            className="rounded-xl border border-emerald-500/50 px-6 py-3 font-semibold text-emerald-200 transition hover:bg-emerald-500/10"
          >
            Демо dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}

