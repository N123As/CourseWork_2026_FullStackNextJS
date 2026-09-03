import Link from "next/link";
import { deleteMoodEntry } from "@/lib/actions";
import { getMoodEntries } from "@/lib/data";
import { EntryFilters } from "@/components/EntryFilters";

function getSignalClass(signal: string) {
  if (signal ==="red") {
    return "bg-red-500/10 text-red-200 border-red-900";}

  if (signal ==="orange") {
    return "bg-orange-500/10 text-orange-200 border-orange-900";}

  if (signal ==="green") {
    return "bg-emerald-500/10 text-emerald-200 border-emerald-900";}

  return "bg-slate-500/10 text-slate-300 border-slate-700";
}

function getSignalLabel(signal: string) {
  if (signal === "red") return "Червоний сигнал";
  if (signal === "orange") return "Помаранчевий сигнал";
  if (signal === "green") return "Зелений сигнал";
  return "Нейтральний сигнал";
}

type EntriesPageProps = {
  searchParams: Promise<{
    query?: string;
    signal?: string;
    sort?: string;
    stress?: string;
  }>;
};

export default async function EntriesPage({ searchParams }: EntriesPageProps) {
  const filters = await searchParams;
  const moodEntries = await getMoodEntries(filters);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Щоденні записи</h1>
          <p className="mt-2 text-slate-400">
            Історія настрою, рівня стресу та енергії студента
          </p>
        </div>

        <Link
          href="/dashboard/entries/create"
          className="rounded-xl bg-blue-500 px-5 py-3 text-center font-semibold hover:bg-blue-400"
        >
          Новий запис
        </Link>
      </div>

      {/* <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <input
            placeholder="Пошук за нотаткою..."
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none"
          />

          <select className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none">
            <option>Сортування:нові спочатку</option>
            <option>Сортування:старі спочатку</option>
            <option>Високий стрес</option>
          </select>

          <select className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none">
            <option>Усі запист</option>
            <option>останні 7 днів</option>
            <option>останні 30 днів</option>
          </select>
        </div>
      </div> */}

      <EntryFilters />

      <div className="mt-6 space-y-4">
        {moodEntries.map((entry) => (
          <article
            key={entry.id}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
          >
            <div className="flex flex-col justify-between gap-2 md:flex-row">
              <div>
                <h2 className="text-xl font-semibold">
                  {new Date(entry.created_at).toLocaleDateString("uk-UA")}
                </h2>

                <span
                  className={`mt-3 inline-block rounded-full border px-3 py-1 text-sm ${getSignalClass(
                    entry.detected_signal
                  )}`}
                >
                  {getSignalLabel(entry.detected_signal)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-200">
                  Настрій: {entry.mood_level}/10
                </span>
                <span className="rounded-full bg-red-500/10 px-3 py-1 text-red-200">
                  Стрес: {entry.stress_level}/10
                </span>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-200">
                  Енергія: {entry.energy_level}/10
                </span>
              </div>
            </div>

            <p className="mt-4 text-slate-300">{entry.note}</p>
            {entry.detected_keywords && (
              <p className="mt-3 text-sm text-slate-400">
                Виявлені ключові слова: {entry.detected_keywords}
              </p>
            )}

            {entry.recommendation && (
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
                {entry.recommendation}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/dashboard/entries/${entry.id}/edit`}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
              >
                Редагувати
              </Link>

              <form action={deleteMoodEntry}>
                <input type="hidden" name="id" value={entry.id} />
                <button
                  type="submit"
                  className="rounded-lg border border-red-800 px-4 py-2 text-sm text-red-300 hover:bg-red-950"
                >
                  Видалити
                </button>
              </form>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}