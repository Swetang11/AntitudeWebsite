import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface AdminPageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function AdminPageHeader({ title, description, actions, className }: AdminPageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between', className)}>
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-secondary-900 dark:text-white">{title}</h2>
        {description && (
          <p className="mt-1 max-w-2xl text-sm text-secondary-500 dark:text-secondary-400">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
