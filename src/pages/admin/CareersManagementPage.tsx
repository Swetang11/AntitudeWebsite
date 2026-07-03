import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { DeleteConfirmDialog } from '../../components/admin/DeleteConfirmDialog';
import { JobFormDialog } from '../../components/admin/forms/JobFormDialog';
import { contentStore, type CreateJobInput } from '../../services/mock/contentStore';
import { useNotificationStore } from '../../store/notificationStore';
import type { Job } from '../../types';
import { formatDate } from '../../utils/formatDate';

export function CareersManagementPage() {
  const { addNotification } = useNotificationStore();
  const [data, setData] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    setIsLoading(true);
    const items = contentStore.getJobs();
    setData(items);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const handleCreate = async (input: CreateJobInput) => {
    try {
      await contentStore.createJob(input);
      setIsFormOpen(false);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Job created successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to create job' });
    }
  };

  const handleUpdate = async (input: CreateJobInput) => {
    if (!selectedJob) return;
    try {
      await contentStore.updateJob(selectedJob.id, input);
      setIsFormOpen(false);
      setSelectedJob(null);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Job updated successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to update job' });
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      await contentStore.deleteJob(itemToDelete);
      setItemToDelete(null);
      loadData();
      addNotification({ type: 'success', title: 'Success', message: 'Job deleted successfully' });
    } catch {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to delete job' });
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Careers Management"
        description="Manage job listings, track applications, and update roles."
        actions={
          <Button 
            onClick={() => {
              setSelectedJob(null);
              setIsFormOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Job
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : data.length === 0 ? (
        <div className="rounded-xl border border-secondary-200 bg-white shadow-sm dark:border-secondary-800 dark:bg-secondary-900 p-12 text-center">
          <p className="text-secondary-500 dark:text-secondary-400">No jobs yet.</p>
          <Button size="sm" className="mt-4" onClick={() => { setSelectedJob(null); setIsFormOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" />
            Create your first job
          </Button>
        </div>
      ) : (
        <AdminTable>
          <AdminTableHead>
            <tr>
              <AdminTh>Job Title</AdminTh>
              <AdminTh>Department</AdminTh>
              <AdminTh>Level</AdminTh>
              <AdminTh>Type</AdminTh>
              <AdminTh>Posted Date</AdminTh>
              <AdminTh className="text-right">Actions</AdminTh>
            </tr>
          </AdminTableHead>
          <AdminTableBody>
            {data.map((job) => (
              <AdminTr key={job.id}>
                <AdminTd className="font-medium !text-secondary-900 dark:!text-white">
                  {job.title}
                </AdminTd>
                <AdminTd>{job.department}</AdminTd>
                <AdminTd>
                  <Badge variant="secondary" className="capitalize">
                    {job.level}
                  </Badge>
                </AdminTd>
                <AdminTd>
                  <Badge variant="outline" className="capitalize">
                    {job.type.replace('-', ' ')}
                  </Badge>
                </AdminTd>
                <AdminTd>{formatDate(job.postedDate)}</AdminTd>
                <AdminTd className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setSelectedJob(job);
                        setIsFormOpen(true);
                      }}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-danger-600 hover:bg-danger-50 hover:text-danger-700 dark:hover:bg-danger-900/30"
                      onClick={() => setItemToDelete(job.id)}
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

      <JobFormDialog
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedJob(null);
        }}
        onSubmit={selectedJob ? handleUpdate : handleCreate}
        initialData={selectedJob}
      />

      <DeleteConfirmDialog
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleDelete}
        title="Delete Job"
        description="Are you sure you want to delete this job listing? This action cannot be undone."
      />
    </div>
  );
}
