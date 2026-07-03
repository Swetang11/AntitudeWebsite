import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useBlogs, useCreateBlog, useUpdateBlog, useDeleteBlog } from '../../hooks/useBlogs';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { formatDate } from '../../utils/formatDate';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';
import { BlogFormDialog } from '../../components/admin/forms/BlogFormDialog';
import { DeleteConfirmDialog } from '../../components/admin/DeleteConfirmDialog';
import { useNotificationStore } from '../../store/notificationStore';
import type { Blog } from '../../types';
import type { CreateBlogInput } from '../../services/endpoints/blogs';

export function BlogManagementPage() {
  const { data: blogs, isLoading } = useBlogs();
  const createBlog = useCreateBlog();
  const updateBlog = useUpdateBlog();
  const deleteBlog = useDeleteBlog();
  const { addNotification } = useNotificationStore();

  const [formOpen, setFormOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Blog | null>(null);

  const openCreate = () => {
    setEditingBlog(null);
    setFormOpen(true);
  };

  const openEdit = (blog: Blog) => {
    setEditingBlog(blog);
    setFormOpen(true);
  };

  const handleSubmit = async (data: CreateBlogInput) => {
    try {
      if (editingBlog) {
        await updateBlog.mutateAsync({ id: editingBlog.id, input: data });
        addNotification({ type: 'success', title: 'Blog updated', message: `"${data.title}" has been updated.` });
      } else {
        await createBlog.mutateAsync(data);
        addNotification({ type: 'success', title: 'Blog created', message: `"${data.title}" has been published.` });
      }
      setFormOpen(false);
      setEditingBlog(null);
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to save blog post.' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteBlog.mutateAsync(deleteTarget.id);
      addNotification({ type: 'success', title: 'Blog deleted', message: `"${deleteTarget.title}" has been removed.` });
      setDeleteTarget(null);
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to delete blog post.' });
    }
  };

  const isSaving = createBlog.isPending || updateBlog.isPending;

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="Blog Management"
        description="Create, edit, and delete blog posts."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>
            New Post
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : blogs?.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-soft ring-1 ring-secondary-200/80 dark:bg-secondary-900 dark:ring-secondary-700">
          <p className="text-secondary-500 dark:text-secondary-400">No blog posts yet.</p>
          <Button variant="primary" size="sm" className="mt-4" leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>
            Create your first post
          </Button>
        </div>
      ) : (
        <AdminTable>
          <AdminTableHead>
            <tr>
              <AdminTh>Title</AdminTh>
              <AdminTh>Category</AdminTh>
              <AdminTh>Published</AdminTh>
              <AdminTh className="text-right">Actions</AdminTh>
            </tr>
          </AdminTableHead>
          <AdminTableBody>
            {blogs?.map((blog) => (
              <AdminTr key={blog.id}>
                <AdminTd className="font-medium !text-secondary-900 dark:!text-white">{blog.title}</AdminTd>
                <AdminTd>{blog.category}</AdminTd>
                <AdminTd>{formatDate(blog.publishDate)}</AdminTd>
                <AdminTd className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" leftIcon={<Pencil className="h-3.5 w-3.5" />} onClick={() => openEdit(blog)}>
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-error-600 hover:text-error-700 dark:text-error-400" leftIcon={<Trash2 className="h-3.5 w-3.5" />} onClick={() => setDeleteTarget(blog)}>
                      Delete
                    </Button>
                  </div>
                </AdminTd>
              </AdminTr>
            ))}
          </AdminTableBody>
        </AdminTable>
      )}

      <BlogFormDialog
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditingBlog(null); }}
        onSubmit={handleSubmit}
        blog={editingBlog}
        isLoading={isSaving}
      />

      <DeleteConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Blog Post"
        itemName={deleteTarget?.title ?? ''}
        isLoading={deleteBlog.isPending}
      />
    </div>
  );
}
