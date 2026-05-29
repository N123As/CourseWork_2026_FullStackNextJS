import Link from "next/link";
import { deleteTask, toggleTaskStatus } from "@/lib/actions";
import { getTasks } from "@/lib/data";

function getPriorityLabel(priority: string) {
  if (priority === "high") return "Високий";
  if (priority === "medium") return "Середній";
  return "Низький";
}

function getPriorityClass(priority: string) {
  if (priority === "high") return "bg-red-500/10 text-red-200";
  if (priority === "medium") return "bg-orange-500/10 text-orange-200";
  return "bg-emerald-500/10 text-emerald-200";
}

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Особисті завдання</h1>
          <p className="mt-2 text-slate-400">
            Студент може створювати, редагувати, видаляти та позначати завдання
            як виконані.
          </p>
        </div>

        <Link
          href="/dashboard/tasks/create"
          className="rounded-xl bg-blue-500 px-5 py-3 text-center font-semibold hover:bg-blue-400"
        >
          Нове завдання
        </Link>
      </div>

      <div className="mt-6 grid gap-4">
        {tasks.length === 0 && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-400">
            Завдань поки немає.
          </div>
        )}

        {tasks.map((task) => (
          <article
            key={task.id}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
          >
            <div className="flex flex-col justify-between gap-3 md:flex-row">
              <div>
                <h2
                  className={`text-xl font-semibold ${
                    task.is_completed ? "text-slate-500 line-through" : ""
                  }`}
                >
                  {task.title}
                </h2>

                <p className="mt-2 text-slate-400">
                  {task.description || "Без опису"}
                </p>

                <p className="mt-3 text-sm text-slate-500">
                  Статус: {task.is_completed ? "виконано" : "активне"}
                </p>
              </div>

              <span
                className={`h-fit rounded-full px-3 py-1 text-sm ${getPriorityClass(
                  task.priority
                )}`}
              >
                {getPriorityLabel(task.priority)}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <form action={toggleTaskStatus}>
                <input type="hidden" name="id" value={task.id} />

                <button className="rounded-lg border border-emerald-800 px-4 py-2 text-sm text-emerald-300 hover:bg-emerald-950">
                  {task.is_completed
                    ? "Позначити активним"
                    : "Позначити виконаним"}
                </button>
              </form>

              <Link
                href={`/dashboard/tasks/${task.id}/edit`}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
              >
                Редагувати
              </Link>

              <form action={deleteTask}>
                <input type="hidden" name="id" value={task.id} />

                <button className="rounded-lg border border-red-800 px-4 py-2 text-sm text-red-300 hover:bg-red-950">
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