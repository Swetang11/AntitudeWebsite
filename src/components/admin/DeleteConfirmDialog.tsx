import { Dialog } from '../ui/Dialog';
import { Button } from '../ui/Button';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  itemName: string;
  isLoading?: boolean;
}

export function DeleteConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  itemName,
  isLoading,
}: DeleteConfirmDialogProps) {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-error-100 dark:bg-error-900/30">
          <AlertTriangle className="h-5 w-5 text-error-600 dark:text-error-400" />
        </div>
        <p className="text-sm text-secondary-600 dark:text-secondary-400">
          Are you sure you want to delete <span className="font-semibold text-secondary-900 dark:text-white">"{itemName}"</span>? This action cannot be undone.
        </p>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="outline" onClick={onClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button variant="destructive" onClick={onConfirm} isLoading={isLoading}>
          Delete
        </Button>
      </div>
    </Dialog>
  );
}
