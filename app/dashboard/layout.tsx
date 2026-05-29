import { AppSidebar } from "@/components/AppSidebar";
import { requireUser } from "@/lib/session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireUser();

  return (
    <main className="min-h-screen bg-slate-950 text-white md:flex">
      <AppSidebar />
      <section className="flex-1 p-6 md:p-10">{children}</section>
    </main>
  );
}

