import { Fragment, useState } from 'react';
import { useUsers, useCreateUser, useUpdateUserRole, useUpdateUserStatus } from '../../hooks/useUsers';
import { useNotificationStore } from '../../store/notificationStore';
import { useAuthStore } from '../../store/authStore';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminStatCard } from '../../components/admin/AdminStatCard';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';
import { UserFormDialog } from '../../components/admin/forms/UserFormDialog';
import { ROLE_LABELS, ROLE_PERMISSIONS, PERMISSION_LABELS } from '../../constants/permissions';
import { ROLES, type UserRole } from '../../constants/siteConfig';
import { Users, UserCheck, UserX, Plus } from 'lucide-react';

const ASSIGNABLE_ROLES: UserRole[] = [
  ROLES.VISITOR,
  ROLES.CONTENT_MANAGER,
  ROLES.MARKETING_MANAGER,
  ROLES.ADMINISTRATOR,
];

export function UserManagementPage() {
  const { data: users, isLoading } = useUsers();
  const createUser = useCreateUser();
  const updateRole = useUpdateUserRole();
  const updateStatus = useUpdateUserStatus();
  const { addNotification } = useNotificationStore();
  const currentUser = useAuthStore((s) => s.user);
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  const activeCount = users?.filter((u) => u.status === 'active').length ?? 0;
  const inactiveCount = users?.filter((u) => u.status === 'inactive').length ?? 0;

  const handleRoleChange = async (userId: string, role: UserRole) => {
    try {
      await updateRole.mutateAsync({ userId, role });
      addNotification({ type: 'success', title: 'Role updated', message: 'User role has been updated.' });
    } catch {
      addNotification({ type: 'error', title: 'Update failed', message: 'Could not update user role.' });
    }
  };

  const handleStatusToggle = async (userId: string, currentStatus: 'active' | 'inactive') => {
    const status = currentStatus === 'active' ? 'inactive' : 'active';
    try {
      await updateStatus.mutateAsync({ userId, status });
      addNotification({ type: 'success', title: 'Status updated', message: `User is now ${status}.` });
    } catch {
      addNotification({ type: 'error', title: 'Update failed', message: 'Could not update user status.' });
    }
  };

  const handleCreateUser = async (data: { name: string; email: string; role: UserRole }) => {
    try {
      await createUser.mutateAsync(data);
      addNotification({ type: 'success', title: 'User added', message: `${data.name} has been added.` });
      setIsAddUserOpen(false);
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to add user.' });
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="User Management"
        description="Manage user accounts, assign roles, and control access permissions."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={() => setIsAddUserOpen(true)}>
            Add User
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <AdminStatCard label="Total Users" value={String(users?.length ?? 0)} icon={Users} />
        <AdminStatCard label="Active" value={String(activeCount)} trend="up" change="Currently active" icon={UserCheck} iconColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" />
        <AdminStatCard label="Inactive" value={String(inactiveCount)} icon={UserX} iconColor="bg-secondary-100 text-secondary-600 dark:bg-secondary-800 dark:text-secondary-400" />
      </div>

      <AdminTable>
        <AdminTableHead>
          <tr>
            <AdminTh>User</AdminTh>
            <AdminTh>Role</AdminTh>
            <AdminTh>Status</AdminTh>
            <AdminTh className="text-right">Actions</AdminTh>
          </tr>
        </AdminTableHead>
        <AdminTableBody>
          {users?.map((u) => (
            <Fragment key={u.id}>
              <AdminTr>
                <AdminTd className="!whitespace-normal">
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt={u.name} className="h-9 w-9 rounded-full ring-2 ring-secondary-100 dark:ring-secondary-700" />
                    <div>
                      <p className="font-medium text-secondary-900 dark:text-white">{u.name}</p>
                      <p className="text-xs text-secondary-500">{u.email}</p>
                    </div>
                  </div>
                </AdminTd>
                <AdminTd>
                  <select
                    value={u.role}
                    disabled={u.id === currentUser?.id || updateRole.isPending}
                    onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                    className="rounded-lg border-secondary-300 bg-white text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
                  >
                    {ASSIGNABLE_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {ROLE_LABELS[role]}
                      </option>
                    ))}
                  </select>
                </AdminTd>
                <AdminTd>
                  <Badge variant={u.status === 'active' ? 'success' : 'default'}>{u.status}</Badge>
                </AdminTd>
                <AdminTd className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setExpandedUserId(expandedUserId === u.id ? null : u.id)}>
                      Permissions
                    </Button>
                    <Button variant="outline" size="sm" disabled={u.id === currentUser?.id} onClick={() => handleStatusToggle(u.id, u.status)}>
                      {u.status === 'active' ? 'Deactivate' : 'Activate'}
                    </Button>
                  </div>
                </AdminTd>
              </AdminTr>
              {expandedUserId === u.id && (
                <AdminTr>
                  <AdminTd colSpan={4} className="!bg-secondary-50/80 dark:!bg-secondary-800/40">
                    <p className="mb-2 text-xs font-semibold uppercase text-secondary-500">Role Permissions</p>
                    <div className="flex flex-wrap gap-2">
                      {ROLE_PERMISSIONS[u.role].map((p) => (
                        <Badge key={p} variant="outline" size="sm">
                          {PERMISSION_LABELS[p]}
                        </Badge>
                      ))}
                    </div>
                  </AdminTd>
                </AdminTr>
              )}
            </Fragment>
          ))}
        </AdminTableBody>
      </AdminTable>

      <UserFormDialog
        isOpen={isAddUserOpen}
        onClose={() => setIsAddUserOpen(false)}
        onSubmit={handleCreateUser}
        isLoading={createUser.isPending}
      />
    </div>
  );
}
