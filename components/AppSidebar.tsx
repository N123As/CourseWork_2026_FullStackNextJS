import Link from "next/link";
import { logoutUser } from "@/lib/actions";
const links = [
  { href: "/dashboard", label: "Огляд" },
  { href: "/dashboard/entries", label: "Щоденні записи" },
  { href: "/dashboard/tasks", label: "Завдання" },
  { href: "/dashboard/statistics", label: "Статистика" },
  { href: "/dashboard/admin", label: "Адміністрування" },
];

export function AppSidebar() {
  //fixed 5.28
  return (
    <aside className="min-h-screen w-full border-r border-slate-800 bg-slate-950 p-6 text-white md:w-72">
      <div className="mb-8">
        <p className="text-sm text-blue-300">STUDENT MOOD TRACKER</p>
        <h1 className="mt-2 text-xl font-bold">Панель студента</h1>
      </div>

      <nav className="flex flex-col gap-2">
        {links.map((link)=> (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/*<div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-sm text-slate-400">Статус</p>
        <p className="mt-1 font-semibold text-emerald-300">Демо-режим</p>
        <p className="mt-2 text-xs text-slate-500">
          для показа для звіту
        </p>
      </div>*/}
      <form action={logoutUser} className="mt-6">
        <button
          type="submit"
          className="w-full rounded-xl border border-red-800 px-4 py-3 text-left text-sm font-semibold text-red-300 transition hover:bg-red-950"
        >
          ВИЙТИ З АКАУНТУ
        </button>
      </form>
    </aside>
  );
}
