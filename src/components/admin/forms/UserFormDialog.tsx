import { useState } from 'react';
import { Dialog } from '../../ui/Dialog';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';
import { ROLE_LABELS } from '../../../constants/permissions';
import { ROLES, type UserRole } from '../../../constants/siteConfig';

interface UserFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; role: UserRole }) => Promise<void>;
  isLoading?: boolean;
}

const ASSIGNABLE_ROLES: UserRole[] = [
  ROLES.VISITOR,
  ROLES.CONTENT_MANAGER,
  ROLES.MARKETING_MANAGER,
  ROLES.ADMINISTRATOR,
];

export function UserFormDialog({ isOpen, onClose, onSubmit, isLoading }: UserFormDialogProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: ROLES.VISITOR as UserRole,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
    if (!isLoading) {
      setForm({ name: '', email: '', role: ROLES.VISITOR });
    }
  };

  const set = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Add New User"
      description="Create a new user account and assign them a role."
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={form.name}
          onChange={(e) => set('name', e.target.value)}
          required
        />
        <Input
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(e) => set('email', e.target.value)}
          required
        />
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">
            User Role
          </label>
          <select
            value={form.role}
            onChange={(e) => set('role', e.target.value as UserRole)}
            className="w-full rounded-lg border border-secondary-200 bg-white px-4 py-2.5 text-sm text-secondary-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-secondary-700 dark:bg-secondary-900 dark:text-white"
            required
          >
            {ASSIGNABLE_ROLES.map((role) => (
              <option key={role} value={role}>
                {ROLE_LABELS[role]}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            Add User
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
