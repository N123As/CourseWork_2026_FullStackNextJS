import Link from "next/link";
import { loginUser } from "@/lib/actions";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <h1 className="text-3xl font-bold">Вхід у систему</h1>

        <p className="mt-2 text-sm text-slate-400">
          Увійдіть, щоб переглядати власні записи настрою та завдання 
        </p>

        <form action={loginUser} className="mt-8 space-y-5">
          <div>
            <label className="text-sm text-slate-300" htmlFor="email">
              Email
            </label>   

            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="student@zhytometr.test"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
            />
          </div> 

          <div>
            <label className="text-sm text-slate-300" htmlFor="password">
              Пароль
            </label>

            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="Введіть пароль"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-400"
            />
          </div>

          <button
            type="submit"
            className="block w-full rounded-xl bg-blue-500 px-4 py-3 text-center font-semibold transition hover:bg-blue-400"
          >
            Увійти
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-400">
          Немає акаунту?{" "}
          <Link href="/register" className="text-blue-300 hover:underline">
            Зареєструватися
          </Link>
        </p>
      </section>
    </main>
  );
}