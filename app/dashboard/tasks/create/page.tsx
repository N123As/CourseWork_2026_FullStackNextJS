import { createTask } from "@/lib/actions";

export default function CreateTaskPage()
{
  return (
    <div>
      <h1 className="text-3xl font-bold">Створити завдання</h1>

      <p className="mt-2 text-slate-400">
        Додайте особисте завдання для планування навчального навантаження.
      </p>

      <form
        action={createTask}
        className="mt-8 max-w-2xl space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6"
      >
        <div>
          <label className="text-sm text-slate-300" htmlFor="title">
            Назва завдання
          </label>

          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="Наприклад: підготувати звіт"
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="text-sm text-slate-300" htmlFor="description">
            Опис
          </label>

          <textarea
            id="description"
            name="description"
            rows={4}
            placeholder="Деталі завдання..."
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="text-sm text-slate-300" htmlFor="priority">
            Пріоритет
          </label>

          <select
            id="priority"
            name="priority"
            defaultValue="medium"
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
          >
            <option value="high">Високий</option>
            <option value="medium">Середній</option>
            <option value="low">Низький</option>
          </select>
        </div>

        <button
          type="submit"
          className="rounded-xl bg-blue-500 px-5 py-3 font-semibold hover:bg-blue-400"
        >
          Зберегти завдання
        </button>
      </form>
    </div>
  );
}