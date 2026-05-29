import { getUsersActivity } from "@/lib/data";
import { requireAdmin } from "@/lib/session";

function getRiskLabel(user: {
  redSignalsCount: number;
  orangeSignalsCount: number;
  averageStress: number;
}) {
  if (user.redSignalsCount >0) {
    return {
      label:"Критичний стан",
      className: "border-red-900 bg-red-950/30 text-red-200",
    };
  }

  if (user.orangeSignalsCount >0 || user.averageStress >= 7) {
    return {
      label:"Потребує уваги",
      className: "border-orange-900 bg-orange-950/30 text-orange-200",
    };
  }

  return {
    label:"Стабільний стан",
    className: "border-emerald-900 bg-emerald-950/30 text-emerald-200",
  };
}

export default async function AdminPage() {
  await requireAdmin()
  const users = await getUsersActivity();

  const criticalUsers = users.filter((user) => user.redSignalsCount > 0);
  const attentionUsers = users.filter(
    (user) =>
      user.redSignalsCount === 0 &&
      (user.orangeSignalsCount > 0 || user.averageStress >= 7)
  );

  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold">Адміністративна панель</h1>
        <p className="mt-2 text-slate-400">
          Перегляд користувачів, їх активності та студентів, які можуть
          потребувати додаткової уваги через високий рівень стресу або виявлені
          сигнали.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Усього користувачів</p>
          <p className="mt-2 text-3xl font-bold">{users.length}</p>
        </div>

        <div className="rounded-2xl border border-red-900/70 bg-red-950/20 p-5">
          <p className="text-sm text-red-200">Критичні сигнали</p>
          <p className="mt-2 text-3xl font-bold text-red-200">
            {criticalUsers.length}
          </p>
        </div>

        <div className="rounded-2xl border border-orange-900/70 bg-orange-950/20 p-5">
          <p className="text-sm text-orange-200">Потребують уваги</p>
          <p className="mt-2 text-3xl font-bold text-orange-200">
            {attentionUsers.length}
          </p>
        </div>
      </div>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-2xl font-bold">Студенти з підвищеним ризиком</h2>

        <p className="mt-2 text-sm text-slate-400">
          Цей блок допомагає адміністратору або куратору швидко знайти
          студентів, у яких були червоні сигнали, помаранчеві сигнали або
          середній рівень стресу від 7 до 10.
        </p>

        <div className="mt-6 grid gap-4">
          {[...criticalUsers, ...attentionUsers].length === 0 && (
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-slate-400">
              Студентів із підвищеним ризиком не виявлено.
            </div>
          )}

          {[...criticalUsers, ...attentionUsers].map((user) => {
            const risk = getRiskLabel(user);

            return (
              <article
                key={user.id}
                className="rounded-xl border border-slate-800 bg-slate-950 p-5"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="text-lg font-semibold">{user.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{user.email}</p>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-sm ${risk.className}`}
                  >
                    {risk.label}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 text-sm md:grid-cols-4">
                  <div className="rounded-xl bg-slate-900 p-3">
                    <p className="text-slate-500">Середній стрес</p>
                    <p className="mt-1 font-semibold text-white">
                      {user.averageStress}/10
                    </p>
                  </div>

                  <div className="rounded-xl bg-red-950/30 p-3">
                    <p className="text-red-300">Червоні сигнали</p>
                    <p className="mt-1 font-semibold text-red-200">
                      {user.redSignalsCount}
                    </p>
                  </div>

                  <div className="rounded-xl bg-orange-950/30 p-3">
                    <p className="text-orange-300">Помаранчеві сигнали</p>
                    <p className="mt-1 font-semibold text-orange-200">
                      {user.orangeSignalsCount}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-900 p-3">
                    <p className="text-slate-500">Останній запис</p>
                    <p className="mt-1 font-semibold text-white">
                      {user.lastEntryDate
                        ? new Date(user.lastEntryDate).toLocaleDateString(
                            "uk-UA"
                          )
                        : "немає"}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <div className="border-b border-slate-800 p-6">
          <h2 className="text-2xl font-bold">Усі користувачі</h2>
          <p className="mt-2 text-sm text-slate-400">
            Загальна таблиця активності користувачів системи.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-950 text-slate-300">
              <tr>
                <th className="p-4">Користувач</th>
                <th className="p-4">Email</th>
                <th className="p-4">Роль</th>
                <th className="p-4">Записи</th>
                <th className="p-4">Завдання</th>
                <th className="p-4">Активні задачі</th>
                <th className="p-4">Середній стрес</th>
                <th className="p-4">Сигнали</th>
                <th className="p-4">Статус</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => {
                const risk = getRiskLabel(user);

                return (
                  <tr key={user.id} className="border-t border-slate-800">
                    <td className="p-4 font-medium text-white">{user.name}</td>
                    <td className="p-4 text-slate-400">{user.email}</td>
                    <td className="p-4 text-slate-400">{user.role}</td>
                    <td className="p-4 text-slate-400">
                      {user.entriesCount}
                    </td>
                    <td className="p-4 text-slate-400">{user.tasksCount}</td>
                    <td className="p-4 text-slate-400">
                      {user.activeTasksCount}
                    </td>
                    <td className="p-4 text-slate-400">
                      {user.averageStress}/10
                    </td>
                    <td className="p-4 text-slate-400">
                      <span className="text-red-300">
                        R: {user.redSignalsCount}
                      </span>{" "}
                      <span className="text-orange-300">
                        O: {user.orangeSignalsCount}
                      </span>{" "}
                      <span className="text-emerald-300">
                        G: {user.greenSignalsCount}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs ${risk.className}`}
                      >
                        {risk.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}