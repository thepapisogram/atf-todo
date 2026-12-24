export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="h-14 border-b border-slate-200 bg-white" />
      <div className="mx-auto max-w-2xl animate-pulse px-4 py-8">
        <div className="h-7 w-40 rounded-lg bg-slate-200" />
        <div className="mt-2 h-4 w-56 rounded bg-slate-200" />
        <div className="mt-5 h-11 rounded-lg bg-slate-200" />
        <div className="mt-6 space-y-3">
          <div className="h-16 rounded-xl bg-slate-200" />
          <div className="h-16 rounded-xl bg-slate-200" />
          <div className="h-16 rounded-xl bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
