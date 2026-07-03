export function ProductSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-[4/3] animate-pulse bg-forest/10 dark:bg-cream/10" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-1/3 animate-pulse rounded bg-forest/10 dark:bg-cream/10" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-forest/10 dark:bg-cream/10" />
        <div className="h-4 w-full animate-pulse rounded bg-forest/10 dark:bg-cream/10" />
      </div>
    </div>
  );
}
