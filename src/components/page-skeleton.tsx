export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="mx-auto max-w-2xl animate-pulse px-4 py-6">
      <div className="h-8 w-40 rounded bg-slate-200" />
      <div className="mt-4 h-10 rounded bg-slate-200" />
      <div className="mt-6 space-y-2">
        <div className="h-14 rounded bg-slate-200" />
        <div className="h-14 rounded bg-slate-200" />
      </div>
    </div>
  );
}
