import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { DeleteConfirmDialog } from '../../components/admin/DeleteConfirmDialog';
import { PartnerFormDialog } from '../../components/admin/forms/PartnerFormDialog';
import { contentStore, type CreatePartnerInput } from '../../services/mock/contentStore';
import { useNotificationStore } from '../../store/notificationStore';
import type { Partner } from '../../types';

export function PartnersManagementPage() {
  const { addNotification } = useNotificationStore();
  const [data, setData] = useState<Partner[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    setIsLoading(true);
    const items = contentStore.getPartners();
    setData(items);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const handleCreate = async (input: CreatePartnerInput) => {
    try {
      await contentStore.createPartner(input);
      setIsFormOpen(false);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Partner created successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to create partner' });
    }
  };

  const handleUpdate = async (input: CreatePartnerInput) => {
    if (!selectedPartner) return;
    try {
      await contentStore.updatePartner(selectedPartner.id, input);
      setIsFormOpen(false);
      setSelectedPartner(null);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Partner updated successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to update partner' });
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      await contentStore.deletePartner(itemToDelete);
      setItemToDelete(null);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Partner deleted successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to delete partner' });
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Partners Management"
        description="Manage corporate partners and update their status."
        actions={
          <Button 
            onClick={() => {
              setSelectedPartner(null);
              setIsFormOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Partner
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : data.length === 0 ? (
        <div className="rounded-xl border border-secondary-200 bg-white shadow-sm dark:border-secondary-800 dark:bg-secondary-900 p-12 text-center">
          <p className="text-secondary-500 dark:text-secondary-400">No partners yet.</p>
          <Button size="sm" className="mt-4" onClick={() => { setSelectedPartner(null); setIsFormOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" />
            Create your first partner
          </Button>
        </div>
      ) : (
        <AdminTable>
          <AdminTableHead>
            <tr>
              <AdminTh>Partner Name</AdminTh>
              <AdminTh>Type</AdminTh>
              <AdminTh>Status</AdminTh>
              <AdminTh>Website</AdminTh>
              <AdminTh className="text-right">Actions</AdminTh>
            </tr>
          </AdminTableHead>
          <AdminTableBody>
            {data.map((partner) => (
              <AdminTr key={partner.id}>
                <AdminTd>
                  <div className="flex items-center gap-3">
                    <Avatar src={partner.logo} name={partner.name} size="md" />
                    <div className="font-medium text-secondary-900 dark:text-white">
                      {partner.name}
                    </div>
                  </div>
                </AdminTd>
                <AdminTd>
                  <Badge variant="outline" className="capitalize">
                    {partner.partnershipType}
                  </Badge>
                </AdminTd>
                <AdminTd>
                  <Badge
                    variant={
                      partner.status === 'active' ? 'success' : partner.status === 'inactive' ? 'danger' : 'warning'
                    }
                    className="capitalize"
                  >
                    {partner.status}
                  </Badge>
                </AdminTd>
                <AdminTd>
                  <a href={partner.website} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                    {partner.website.replace('https://', '')}
                  </a>
                </AdminTd>
                <AdminTd className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setSelectedPartner(partner);
                        setIsFormOpen(true);
                      }}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-danger-600 hover:bg-danger-50 hover:text-danger-700 dark:hover:bg-danger-900/30"
                      onClick={() => setItemToDelete(partner.id)}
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

      <PartnerFormDialog
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedPartner(null);
        }}
        onSubmit={selectedPartner ? handleUpdate : handleCreate}
        initialData={selectedPartner}
      />

      <DeleteConfirmDialog
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleDelete}
        title="Delete Partner"
        description="Are you sure you want to delete this partner? This action cannot be undone."
      />
    </div>
  );
}
