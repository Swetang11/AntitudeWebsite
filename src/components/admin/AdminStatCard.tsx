import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '../../utils/cn';
import { AdminCard } from './AdminCard';

interface AdminStatCardProps {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: LucideIcon;
  iconColor?: string;
  sparkline?: number[];
  className?: string;
}

export function AdminStatCard({
  label,
  value,
  change,
  trend = 'neutral',
  icon: Icon,
  iconColor = 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400',
  sparkline,
  className,
}: AdminStatCardProps) {
  const trendColor =
    trend === 'up'
      ? 'text-success-600 dark:text-success-400'
      : trend === 'down'
        ? 'text-error-600 dark:text-error-400'
        : 'text-secondary-500';

  return (
    <AdminCard className={cn('relative overflow-hidden', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground-muted dark:text-secondary-400">{label}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{value}</p>
          {change && (
            <div className={cn('mt-2 flex items-center gap-1 text-xs font-medium', trendColor)}>
              {trend === 'up' && <TrendingUp className="h-3.5 w-3.5" />}
              {trend === 'down' && <TrendingDown className="h-3.5 w-3.5" />}
              <span>{change}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', iconColor)}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {sparkline && sparkline.length > 1 && (
        <div className="mt-4 h-10">
          <Sparkline data={sparkline} trend={trend} />
        </div>
      )}
    </AdminCard>
  );
}

function Sparkline({ data, trend }: { data: number[]; trend: 'up' | 'down' | 'neutral' }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 100;
  const height = 32;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(' ');

  const stroke =
    trend === 'up' ? '#22c55e' : trend === 'down' ? '#ef4444' : '#3b82f6';

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full" preserveAspectRatio="none">
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
