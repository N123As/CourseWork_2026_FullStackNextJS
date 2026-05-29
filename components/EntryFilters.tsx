"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function EntryFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    //params fix

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    router.push(`/dashboard/entries?${params.toString()}`);
  }

  //fixed
  return (
    <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-4">
      <div className="grid gap-4 md:grid-cols-4">
        <input
          defaultValue={searchParams.get("query") || ""}
          placeholder="Пошук за нотаткою..."
          onChange={(event) => updateFilter("query", event.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
        />

        <select
          defaultValue={searchParams.get("signal") || ""}
          onChange={(event) => updateFilter("signal", event.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
        >
          <option value="">Усі сигнали</option>
          <option value="green">Зелений сигнал</option>
          <option value="orange">Помаранчевий сигнал</option>
          <option value="red">Червоний сигнал</option>
          <option value="neutral">Нейтральний сигнал</option>
        </select>

        <select
          defaultValue={searchParams.get("stress") || ""}
          onChange={(event) => updateFilter("stress", event.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
        >
          <option value="">Будь-який рівень стресу</option>
          <option value="high">Високий стрес</option>
        </select>

        <select
          defaultValue={searchParams.get("sort") || "newest"}
          onChange={(event) => updateFilter("sort", event.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
        >
          <option value="newest">Нові спочатку</option>
          <option value="oldest">Старі спочатку</option>
        </select>
      </div>
    </div>
  );
}
