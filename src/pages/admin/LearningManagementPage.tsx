import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';
import { Spinner } from '../../components/ui/Spinner';
import { Avatar } from '../../components/ui/Avatar';
import { DeleteConfirmDialog } from '../../components/admin/DeleteConfirmDialog';
import { LearnFormDialog } from '../../components/admin/forms/LearnFormDialog';
import { contentStore, type CreateLearnItemInput } from '../../services/mock/contentStore';
import { useNotificationStore } from '../../store/notificationStore';
import type { LearnItem } from '../../types';
import { formatDate } from '../../utils/formatDate';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export function LearningManagementPage() {
  const { addNotification } = useNotificationStore();
  const [data, setData] = useState<LearnItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    setIsLoading(true);
    const items = contentStore.getLearnItems();
    setData(items);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LearnItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const handleCreate = async (input: CreateLearnItemInput) => {
    try {
      await contentStore.createLearnItem(input);
      setIsFormOpen(false);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Resource created successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to create resource' });
    }
  };

  const handleUpdate = async (input: CreateLearnItemInput) => {
    if (!selectedItem) return;
    try {
      await contentStore.updateLearnItem(selectedItem.id, input);
      setIsFormOpen(false);
      setSelectedItem(null);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Resource updated successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to update resource' });
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      await contentStore.deleteLearnItem(itemToDelete);
      setItemToDelete(null);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Resource deleted successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to delete resource' });
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Learning Resources"
        description="Manage tutorials, courses, videos, and guides."
        actions={
          <Button 
            onClick={() => {
              setSelectedItem(null);
              setIsFormOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Resource
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : data.length === 0 ? (
        <div className="rounded-xl border border-secondary-200 bg-white shadow-sm dark:border-secondary-800 dark:bg-secondary-900 p-12 text-center">
          <p className="text-secondary-500 dark:text-secondary-400">No resources yet.</p>
          <Button size="sm" className="mt-4" onClick={() => { setSelectedItem(null); setIsFormOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" />
            Create your first resource
          </Button>
        </div>
      ) : (
        <AdminTable>
          <AdminTableHead>
            <tr>
              <AdminTh>Title</AdminTh>
              <AdminTh>Type</AdminTh>
              <AdminTh>Category</AdminTh>
              <AdminTh>Author</AdminTh>
              <AdminTh>Publish Date</AdminTh>
              <AdminTh className="text-right">Actions</AdminTh>
            </tr>
          </AdminTableHead>
          <AdminTableBody>
            {data.map((item) => (
              <AdminTr key={item.id}>
                <AdminTd className="font-medium !text-secondary-900 dark:!text-white max-w-xs truncate">
                  {item.title}
                </AdminTd>
                <AdminTd>
                  <Badge variant="outline" className="capitalize">
                    {item.type}
                  </Badge>
                </AdminTd>
                <AdminTd>
                  <Badge variant="secondary">
                    {item.category}
                  </Badge>
                </AdminTd>
                <AdminTd>
                  <div className="flex items-center gap-2">
                    <Avatar src={item.author.avatar} name={item.author.name} size="sm" />
                    <span className="text-sm">{item.author.name}</span>
                  </div>
                </AdminTd>
                <AdminTd>{formatDate(item.publishDate)}</AdminTd>
                <AdminTd className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setSelectedItem(item);
                        setIsFormOpen(true);
                      }}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-danger-600 hover:bg-danger-50 hover:text-danger-700 dark:hover:bg-danger-900/30"
                      onClick={() => setItemToDelete(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </AdminTd>
              </AdminTr>
            ))}
          </AdminTableBody>
        </AdminTable>
      )}

      <LearnFormDialog
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedItem(null);
        }}
        onSubmit={selectedItem ? handleUpdate : handleCreate}
        initialData={selectedItem}
      />

      <DeleteConfirmDialog
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleDelete}
        title="Delete Resource"
        description="Are you sure you want to delete this resource? This action cannot be undone."
      />
    </div>
  );
}
