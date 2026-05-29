import { createMoodEntry } from "@/lib/actions";

export default function CreateEntryPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Додати щоденний запис</h1>

      <p className="mt-2 text-slate-400">
        Заповніть інформацію про настрій, рівень стресу та енергії. Система
        автоматично визначить емоційний сигнал на основі нотатки.
      </p>

      <form
        action={createMoodEntry}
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
            placeholder="Наприклад: 7"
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
            placeholder="Наприклад: 6"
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
            placeholder="Наприклад: 5"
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
            placeholder="Коротко опишіть свій стан..."
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-blue-500 px-5 py-3 font-semibold hover:bg-blue-400"
        >
          Зберегти запис
        </button>
      </form>
    </div>
  );
}