"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <section className="w-full max-w-xl rounded-3xl border border-red-900 bg-red-950/20 p-8 text-center shadow-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-red-900 bg-red-950/50 text-2xl font-bold text-red-200">
          !
        </div>

        <h1 className="mt-6 text-3xl font-bold text-white">
          Виникла помилка
        </h1>

        <p className="mt-3 text-slate-300">
          Під час завантаження dashboard сталася помилка. Спробуйте повторити
          дію або оновити сторінку.
        </p>

        <p className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-3 text-left text-sm text-slate-400">
          {error.message}
        </p>

        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-xl bg-blue-500 px-5 py-3 font-semibold text-white hover:bg-blue-400"
        >
          Спробувати ще раз
        </button>
      </section>
    </div>
  );
}