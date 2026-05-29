export default function DashboardLoading() {
  return (
    <div>
      <div className="h-8 w-64 animate-pulse rounded-xl bg-slate-800" />
      <div className="mt-3 h-4 w-96 max-w-full animate-pulse rounded-xl bg-slate-800" />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="h-32 animate-pulse rounded-2xl bg-slate-900" />
        <div className="h-32 animate-pulse rounded-2xl bg-slate-900" />
        <div className="h-32 animate-pulse rounded-2xl bg-slate-900" />
      </div>

      <div className="mt-8 space-y-4">
        <div className="h-28 animate-pulse rounded-2xl bg-slate-900" />
        <div className="h-28 animate-pulse rounded-2xl bg-slate-900" />
        <div className="h-28 animate-pulse rounded-2xl bg-slate-900" />
      </div>
    </div>
  );
}

