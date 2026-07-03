import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { AdminCard } from './AdminCard';

interface AdminTableProps {
  children: ReactNode;
  className?: string;
}

export function AdminTable({ children, className }: AdminTableProps) {
  return (
    <AdminCard padding="none" className={cn('overflow-hidden', className)}>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">{children}</table>
      </div>
    </AdminCard>
  );
}

export function AdminTableHead({ children }: { children: ReactNode }) {
  return <thead className="bg-secondary-50/80 dark:bg-secondary-800/80">{children}</thead>;
}

export function AdminTableBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-secondary-200 dark:divide-secondary-700">{children}</tbody>;
}

export function AdminTh({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <th
      className={cn(
        'px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-secondary-500 dark:text-secondary-400',
        className
      )}
    >
      {children}
    </th>
  );
}

export function AdminTd({ children, className, colSpan }: { children: ReactNode; className?: string; colSpan?: number }) {
  return (
    <td colSpan={colSpan} className={cn('whitespace-nowrap px-5 py-4 text-sm text-secondary-600 dark:text-secondary-300', className)}>
      {children}
    </td>
  );
}

export function AdminTr({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <tr className={cn('transition-colors hover:bg-secondary-50/80 dark:hover:bg-secondary-800/40', className)}>
      {children}
    </tr>
  );
}
