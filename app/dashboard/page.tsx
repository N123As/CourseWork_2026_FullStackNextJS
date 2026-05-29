import Link from "next/link";
import { StatCard } from "@/components/StatCard";
import { getDashboardStats } from "@/lib/data";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Огляд стану студента</h1>
          <p className="mt-2 text-slate-400">
            Коротка інформація про настрій, стрес, енергію та активні завдання.
          </p>
        </div>

        <Link
          href="/dashboard/entries/create"
          className="rounded-xl bg-blue-500 px-5 py-3 text-center font-semibold hover:bg-blue-400"
        >
          Додати запис
        </Link>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <StatCard
          title="Середній настрій"
          value={`${stats.averageMood}/10`}
          description="На основі щоденних записів."
        />

        <StatCard
          title="Середній стрес"
          value={`${stats.averageStress}/10`}
          description="Чим вище значення, тим більше навантаження."
        />

        <StatCard
          title="Середня енергія"
          value={`${stats.averageEnergy}/10`}
          description="Показник загального ресурсу студента."
        />

        <StatCard
          title="Активні завдання"
          value={String(stats.activeTasks)}
          description="Завдання, які ще не виконані."
        />
      </div>

      <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-xl font-semibold">Рекомендація</h2>
        <p className="mt-3 text-slate-300">
          Якщо рівень стресу залишається високим декілька днів поспіль,
          рекомендується зменшити навчальне навантаження, зробити перерву або
          звернутися по підтримку.
        </p>
      </div>
    </div>
  );
}

