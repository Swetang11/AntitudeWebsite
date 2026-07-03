import { cn } from '../../utils/cn';

interface SkeletonCardProps { className?: string; lines?: number; hasImage?: boolean; }

export function SkeletonCard({ className, lines = 3, hasImage = true }: SkeletonCardProps) {
  return (
    <div className={cn('animate-pulse rounded-2xl bg-white p-4 shadow-sm dark:bg-secondary-800', className)}>
      {hasImage && <div className="mb-4 h-48 rounded-xl bg-secondary-200 dark:bg-secondary-700" />}
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn('h-4 rounded bg-secondary-200 dark:bg-secondary-700', i === lines - 1 ? 'w-3/4' : 'w-full')}
          />
        ))}
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );
}
