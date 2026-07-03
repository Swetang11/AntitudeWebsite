import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useResearch, useCreateResearch, useUpdateResearch, useDeleteResearch } from '../../hooks/useResearch';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { formatDate } from '../../utils/formatDate';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';
import { ResearchFormDialog } from '../../components/admin/forms/ResearchFormDialog';
import { DeleteConfirmDialog } from '../../components/admin/DeleteConfirmDialog';
import { useNotificationStore } from '../../store/notificationStore';
import type { Research } from '../../types';
import type { CreateResearchInput } from '../../services/endpoints/research';

export function ResearchManagementPage() {
  const { data: research, isLoading } = useResearch();
  const createResearch = useCreateResearch();
  const updateResearch = useUpdateResearch();
  const deleteResearch = useDeleteResearch();
  const { addNotification } = useNotificationStore();

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Research | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Research | null>(null);

  const openCreate = () => {
    setEditingItem(null);
    setFormOpen(true);
  };

  const openEdit = (item: Research) => {
    setEditingItem(item);
    setFormOpen(true);
  };

  const handleSubmit = async (data: CreateResearchInput) => {
    try {
      if (editingItem) {
        await updateResearch.mutateAsync({ id: editingItem.id, input: data });
        addNotification({ type: 'success', title: 'Research updated', message: `"${data.title}" has been updated.` });
      } else {
        await createResearch.mutateAsync(data);
        addNotification({ type: 'success', title: 'Research uploaded', message: `"${data.title}" has been added.` });
      }
      setFormOpen(false);
      setEditingItem(null);
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to save research publication.' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteResearch.mutateAsync(deleteTarget.id);
      addNotification({ type: 'success', title: 'Research deleted', message: `"${deleteTarget.title}" has been removed.` });
      setDeleteTarget(null);
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to delete research publication.' });
    }
  };

  const isSaving = createResearch.isPending || updateResearch.isPending;

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="Research Management"
        description="Upload, edit, and delete research publications."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>
            Upload Research
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : research?.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-soft ring-1 ring-secondary-200/80 dark:bg-secondary-900 dark:ring-secondary-700">
          <p className="text-secondary-500 dark:text-secondary-400">No research publications yet.</p>
          <Button variant="primary" size="sm" className="mt-4" leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>
            Upload your first publication
          </Button>
        </div>
      ) : (
        <AdminTable>
          <AdminTableHead>
            <tr>
              <AdminTh>Research Title</AdminTh>
              <AdminTh>Category</AdminTh>
              <AdminTh>Author</AdminTh>
              <AdminTh>Publish Date</AdminTh>
              <AdminTh>Status</AdminTh>
              <AdminTh className="text-right">Actions</AdminTh>
            </tr>
          </AdminTableHead>
          <AdminTableBody>
            {research?.map((item) => (
              <AdminTr key={item.id}>
                <AdminTd className="max-w-xs truncate font-medium !text-secondary-900 dark:!text-white">{item.title}</AdminTd>
                <AdminTd>{item.category}</AdminTd>
                <AdminTd className="max-w-[160px] truncate">{item.authors.join(', ')}</AdminTd>
                <AdminTd>{formatDate(item.publishDate)}</AdminTd>
                <AdminTd>
                  <Badge variant={item.status === 'published' ? 'success' : item.status === 'archived' ? 'default' : 'warning'}>
                    {item.status}
                  </Badge>
                </AdminTd>
                <AdminTd className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" leftIcon={<Pencil className="h-3.5 w-3.5" />} onClick={() => openEdit(item)}>
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-error-600 hover:text-error-700 dark:text-error-400" leftIcon={<Trash2 className="h-3.5 w-3.5" />} onClick={() => setDeleteTarget(item)}>
                      Delete
                    </Button>
                  </div>
                </AdminTd>
              </AdminTr>
            ))}
          </AdminTableBody>
        </AdminTable>
      )}

      <ResearchFormDialog
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditingItem(null); }}
        onSubmit={handleSubmit}
        research={editingItem}
        isLoading={isSaving}
      />

      <DeleteConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Research"
        itemName={deleteTarget?.title ?? ''}
        isLoading={deleteResearch.isPending}
      />
    </div>
  );
}
