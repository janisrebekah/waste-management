export function LoadingState({ rows = 4, cols = 5 }) {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-3">
          {Array.from({ length: cols }).map((_, j) => (
            <div key={j} className="h-8 bg-slate-200 dark:bg-slate-700 rounded flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function CardSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-4 space-y-3">
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-24" />
          <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16" />
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title = 'No data found', description, icon: Icon }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon && <Icon size={36} className="text-slate-300 dark:text-slate-600 mb-3" />}
      <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">{title}</p>
      {description && <p className="text-xs text-slate-400 mt-1 max-w-xs">{description}</p>}
    </div>
  );
}

export function MapSkeleton() {
  return (
    <div className="w-full h-full bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse flex items-center justify-center">
      <p className="text-slate-400 text-sm">Loading map…</p>
    </div>
  );
}
