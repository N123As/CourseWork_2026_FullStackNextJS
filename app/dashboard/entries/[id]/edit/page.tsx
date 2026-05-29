import Link from "next/link";
import { notFound } from "next/navigation";
import { updateMoodEntry } from "@/lib/actions";
import { getMoodEntryById } from "@/lib/data";

type EditEntryPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditEntryPage({ params }: EditEntryPageProps) {
  const { id } = await params; 
  const entryId = Number(id); 

  if (Number.isNaN(entryId)){
    notFound();
  }

  const entry =await getMoodEntryById(entryId); 

  if (!entry){
    notFound();
  }

  const updateMoodEntryWithId = updateMoodEntry.bind(null, entry.id);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Редагувати щоденний запис</h1>
          <p className="mt-2 text-slate-400">
            Оновіть показники настрою, стресу, енергії та нотатку.
          </p>
        </div>

        <Link
          href="/dashboard/entries"
          className="rounded-xl border border-slate-700 px-5 py-3 text-center font-semibold text-slate-200 hover:bg-slate-800"
        >
          Назад до записів
        </Link>
      </div>

      <form
        action={updateMoodEntryWithId}
        className="mt-8 max-w-2xl space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6"
      >
        <div>
          <label className="text-sm text-slate-300" htmlFor="mood_level">
            Настрій: 1-10
          </label>

          <input
            id="mood_level"
            name="mood_level"
            type="number"
            min="1"
            max="10"
            required
            defaultValue={entry.mood_level}
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="text-sm text-slate-300" htmlFor="stress_level">
            Рівень стресу: 1-10
          </label>

          <input
            id="stress_level"
            name="stress_level"
            type="number"
            min="1"
            max="10"
            required
            defaultValue={entry.stress_level}
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="text-sm text-slate-300" htmlFor="energy_level">
            Енергія: 1-10
          </label>

          <input
            id="energy_level"
            name="energy_level"
            type="number"
            min="1"
            max="10"
            required
            defaultValue={entry.energy_level}
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="text-sm text-slate-300" htmlFor="note">
            Нотатка
          </label>

          <textarea
            id="note"
            name="note"
            rows={5}
            required
            defaultValue={entry.note || ""}
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-blue-500 px-5 py-3 font-semibold hover:bg-blue-400"
        >
          Зберегти зміни
        </button>
      </form>
    </div>
  );
}