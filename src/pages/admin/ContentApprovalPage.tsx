import { useState } from 'react';
import { Check, X, Clock } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminCard } from '../../components/admin/AdminCard';
import { AdminStatCard } from '../../components/admin/AdminStatCard';
import { useNotificationStore } from '../../store/notificationStore';

interface PendingItem {
  id: string;
  title: string;
  type: 'blog' | 'news' | 'research';
  author: string;
  submittedAt: string;
}

const initialPending: PendingItem[] = [
  { id: '1', title: 'AI Trends in Enterprise 2026', type: 'blog', author: 'Content Manager', submittedAt: '2026-06-28' },
  { id: '2', title: 'Antitude Expands to APAC Region', type: 'news', author: 'Content Manager', submittedAt: '2026-06-27' },
  { id: '3', title: 'Quantum Computing Applications', type: 'research', author: 'Dr. Sarah Chen', submittedAt: '2026-06-26' },
];

export function ContentApprovalPage() {
  const [pending, setPending] = useState(initialPending);
  const { addNotification } = useNotificationStore();

  const handleApprove = (id: string) => {
    setPending((items) => items.filter((i) => i.id !== id));
    addNotification({ type: 'success', title: 'Content approved', message: 'The item has been published.' });
  };

  const handleReject = (id: string) => {
    setPending((items) => items.filter((i) => i.id !== id));
    addNotification({ type: 'info', title: 'Content rejected', message: 'The author has been notified.' });
  };

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="Content Approval"
        description="Review and approve content submitted by content managers before publication."
      />

      <AdminStatCard label="Pending Review" value={String(pending.length)} icon={Clock} iconColor="bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" className="max-w-xs" />

      {pending.length === 0 ? (
        <AdminCard padding="lg" className="text-center">
          <p className="text-secondary-500 dark:text-secondary-400">No content pending approval.</p>
        </AdminCard>
      ) : (
        <div className="space-y-3">
          {pending.map((item) => (
            <AdminCard key={item.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Badge variant="warning" className="capitalize">{item.type}</Badge>
                <h3 className="mt-2 font-medium text-secondary-900 dark:text-white">{item.title}</h3>
                <p className="text-sm text-secondary-500">
                  By {item.author} · Submitted {item.submittedAt}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="primary" size="sm" leftIcon={<Check className="h-4 w-4" />} onClick={() => handleApprove(item.id)}>
                  Approve
                </Button>
                <Button variant="outline" size="sm" leftIcon={<X className="h-4 w-4" />} onClick={() => handleReject(item.id)}>
                  Reject
                </Button>
              </div>
            </AdminCard>
          ))}
        </div>
      )}
    </div>
  );
}
