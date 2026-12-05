export default function AgenciaLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-56 rounded-3xl bg-slate-200/70 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06]" />
      <div className="h-24 rounded-2xl bg-slate-200/70 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06]" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="h-44 rounded-3xl bg-slate-200/70 dark:bg-white/[0.04]" />
        <div className="h-44 rounded-3xl bg-slate-200/70 dark:bg-white/[0.04]" />
      </div>
    </div>
  );
}
