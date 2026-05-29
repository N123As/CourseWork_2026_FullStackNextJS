import Link from "next/link";
import { notFound } from "next/navigation";
import { updateTask } from "@/lib/actions";
import { getTaskById } from "@/lib/data";

type EditTaskPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditTaskPage({ params }: EditTaskPageProps) {
  const { id } = await params;
  const taskId = Number(id);

  if (Number.isNaN(taskId)) {
    notFound();
  }
  const task = await getTaskById(taskId);

  if (!task) {
    notFound();
  }

  const updateTaskWithId = updateTask.bind(null, task.id);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Редагувати завдання</h1>
          <p className="mt-2 text-slate-400">
            Оновіть назву, опис або пріоритет особистого завдання.
          </p>
        </div>

        <Link
          href="/dashboard/tasks"
          className="rounded-xl border border-slate-700 px-5 py-3 text-center font-semibold text-slate-200 hover:bg-slate-800"
        >
          Назад до завдань
        </Link>
      </div>

      <form
        action={updateTaskWithId}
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
            defaultValue={task.title}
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
            defaultValue={task.description || ""}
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
            defaultValue={task.priority}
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
          Зберегти зміни
        </button>
      </form>
    </div>
  );
}