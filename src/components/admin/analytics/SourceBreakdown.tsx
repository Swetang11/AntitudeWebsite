import { cn } from '../../../utils/cn';

interface Source {
  name: string;
  value: number;
  color: string;
}

interface SourceBreakdownProps {
  sources: Source[];
  className?: string;
}

export function SourceBreakdown({ sources, className }: SourceBreakdownProps) {
  const total = sources.reduce((sum, s) => sum + s.value, 0);

  let cumulative = 0;
  const segments = sources.map((s) => {
    const pct = (s.value / total) * 100;
    const segment = { ...s, pct, offset: cumulative };
    cumulative += pct;
    return segment;
  });

  const gradient = segments
    .map((s) => `${s.color} ${s.offset}% ${s.offset + s.pct}%`)
    .join(', ');

  return (
    <div className={cn('flex flex-col gap-6 sm:flex-row sm:items-center', className)}>
      <div className="relative mx-auto h-36 w-36 shrink-0 sm:mx-0">
        <div
          className="h-full w-full rounded-full"
          style={{ background: `conic-gradient(${gradient})` }}
        />
        <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white dark:bg-secondary-900">
          <span className="text-2xl font-bold text-secondary-900 dark:text-white">{total}%</span>
          <span className="text-xs text-secondary-500">traffic</span>
        </div>
      </div>

      <ul className="flex-1 space-y-3">
        {sources.map((source) => (
          <li key={source.name} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: source.color }} />
              <span className="text-sm text-secondary-700 dark:text-secondary-300">{source.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-secondary-100 sm:block dark:bg-secondary-800">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(source.value / total) * 100}%`, backgroundColor: source.color }}
                />
              </div>
              <span className="w-10 text-right text-sm font-medium text-secondary-900 dark:text-white">
                {source.value}%
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
