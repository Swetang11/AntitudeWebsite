import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useNews, useCreateNews, useUpdateNews, useDeleteNews } from '../../hooks/useNews';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { formatDate } from '../../utils/formatDate';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';
import { NewsFormDialog } from '../../components/admin/forms/NewsFormDialog';
import { DeleteConfirmDialog } from '../../components/admin/DeleteConfirmDialog';
import { useNotificationStore } from '../../store/notificationStore';
import type { News } from '../../types';
import type { CreateNewsInput } from '../../services/endpoints/news';

export function NewsManagementPage() {
  const { data: news, isLoading } = useNews();
  const createNews = useCreateNews();
  const updateNews = useUpdateNews();
  const deleteNews = useDeleteNews();
  const { addNotification } = useNotificationStore();

  const [formOpen, setFormOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<News | null>(null);

  const openCreate = () => {
    setEditingNews(null);
    setFormOpen(true);
  };

  const openEdit = (item: News) => {
    setEditingNews(item);
    setFormOpen(true);
  };

  const handleSubmit = async (data: CreateNewsInput) => {
    try {
      if (editingNews) {
        await updateNews.mutateAsync({ id: editingNews.id, input: data });
        addNotification({ type: 'success', title: 'News updated', message: `"${data.title}" has been updated.` });
      } else {
        await createNews.mutateAsync(data);
        addNotification({ type: 'success', title: 'News published', message: `"${data.title}" is now live.` });
      }
      setFormOpen(false);
      setEditingNews(null);
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to save news article.' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteNews.mutateAsync(deleteTarget.id);
      addNotification({ type: 'success', title: 'News deleted', message: `"${deleteTarget.title}" has been removed.` });
      setDeleteTarget(null);
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to delete news article.' });
    }
  };

  const isSaving = createNews.isPending || updateNews.isPending;

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="News Management"
        description="Create, edit, and delete news articles."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>
            Publish News
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : news?.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-soft ring-1 ring-secondary-200/80 dark:bg-secondary-900 dark:ring-secondary-700">
          <p className="text-secondary-500 dark:text-secondary-400">No news articles yet.</p>
          <Button variant="primary" size="sm" className="mt-4" leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>
            Publish your first article
          </Button>
        </div>
      ) : (
        <AdminTable>
          <AdminTableHead>
            <tr>
              <AdminTh>Title</AdminTh>
              <AdminTh>Category</AdminTh>
              <AdminTh>Date</AdminTh>
              <AdminTh>Status</AdminTh>
              <AdminTh className="text-right">Actions</AdminTh>
            </tr>
          </AdminTableHead>
          <AdminTableBody>
            {news?.map((item) => (
              <AdminTr key={item.id}>
                <AdminTd className="font-medium !text-secondary-900 dark:!text-white">{item.title}</AdminTd>
                <AdminTd>{item.category}</AdminTd>
                <AdminTd>{formatDate(item.publishDate)}</AdminTd>
                <AdminTd>
                  {item.featured && <Badge variant="primary" size="sm">Featured</Badge>}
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

      <NewsFormDialog
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditingNews(null); }}
        onSubmit={handleSubmit}
        news={editingNews}
        isLoading={isSaving}
      />

      <DeleteConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete News Article"
        itemName={deleteTarget?.title ?? ''}
        isLoading={deleteNews.isPending}
      />
    </div>
  );
}
