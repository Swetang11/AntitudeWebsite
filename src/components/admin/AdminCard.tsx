import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface AdminCardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  noBorder?: boolean;
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export function AdminCard({ children, className, padding = 'md', noBorder = false }: AdminCardProps) {
  return (
    <div
      className={cn(
        'card-surface',
        !noBorder && 'shadow-soft ring-1 ring-card-border/80 dark:shadow-none dark:ring-secondary-700/80',
        paddingMap[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

interface AdminCardHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function AdminCardHeader({ title, description, action, className }: AdminCardHeaderProps) {
  return (
    <div className={cn('mb-4 flex items-start justify-between gap-4', className)}>
      <div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        {description && <p className="mt-0.5 text-sm text-foreground-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
