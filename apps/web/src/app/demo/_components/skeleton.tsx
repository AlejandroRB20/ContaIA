/** Skeleton estructural genérico (docs/13_DESIGN_SYSTEM.md sección 30). */
export function Skeleton({ className }: { className?: string }): React.JSX.Element {
  return (
    <div
      className={`bg-border/60 dark:bg-border-dark/60 animate-pulse rounded-sm ${className ?? 'h-4 w-full'}`}
      aria-hidden="true"
    />
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }): React.JSX.Element {
  return (
    <div className="gap-sm flex flex-col" role="status" aria-label="Cargando datos">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="gap-md flex items-center">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-4 w-1/6" />
          <Skeleton className="h-4 w-1/6" />
          <Skeleton className="h-4 flex-1" />
        </div>
      ))}
    </div>
  );
}
