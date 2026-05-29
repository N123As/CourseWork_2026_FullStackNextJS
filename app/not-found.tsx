import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-red-900 bg-red-950/40 text-3xl font-bold text-red-200">
          404
        </div>

        <h1 className="mt-6 text-3xl font-bold">Сторінку не знайдено</h1>

        <p className="mt-3 text-slate-400">
          Запитана сторінка не існує або була переміщена. Перевірте адресу або
          поверніться на головну сторінку.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-xl bg-blue-500 px-5 py-3 font-semibold text-white hover:bg-blue-400"
          >
            На головну
          </Link>

          <Link
            href="/dashboard"
            className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-200 hover:bg-slate-800"
          >
            До dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}

