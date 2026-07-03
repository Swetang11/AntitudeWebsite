import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../../ui/Modal';
import { Input, Textarea, Select } from '../../ui';
import { Button } from '../../ui/Button';
import type { CreateJobInput } from '../../../services/mock/contentStore';
import type { Job } from '../../../types';

const jobSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  department: z.string().min(1, 'Department is required'),
  location: z.string().min(1, 'Location is required'),
  type: z.enum(['full-time', 'part-time', 'contract', 'remote']),
  level: z.enum(['junior', 'mid', 'senior', 'lead', 'executive']),
  description: z.string().min(10, 'Description is required'),
  requirements: z.string().min(10, 'Requirements are required'),
  responsibilities: z.string().min(10, 'Responsibilities are required'),
  benefits: z.string().min(10, 'Benefits are required'),
  salaryRange: z.string().optional(),
  postedDate: z.string().min(1, 'Posted Date is required'),
});

type JobFormData = z.infer<typeof jobSchema>;

interface JobFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateJobInput) => Promise<void>;
  initialData?: Job | null;
}

export function JobFormDialog({ isOpen, onClose, onSubmit, initialData }: JobFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      type: 'full-time',
      level: 'mid',
      postedDate: new Date().toISOString().split('T')[0],
    },
  });

  useEffect(() => {
    if (initialData && isOpen) {
      reset({
        title: initialData.title,
        department: initialData.department,
        location: initialData.location,
        type: initialData.type,
        level: initialData.level,
        description: initialData.description,
        requirements: initialData.requirements.join('\n'),
        responsibilities: initialData.responsibilities.join('\n'),
        benefits: initialData.benefits.join('\n'),
        salaryRange: initialData.salaryRange || '',
        postedDate: initialData.postedDate,
      });
    } else if (!isOpen) {
      reset();
    }
  }, [initialData, isOpen, reset]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Job' : 'Add New Job'}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit as any)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Job Title" error={errors.title?.message} {...register('title')} />
          <Input label="Department" error={errors.department?.message} {...register('department')} />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <Input label="Location" error={errors.location?.message} {...register('location')} />
          <Input label="Salary Range" placeholder="$100k - $120k" error={errors.salaryRange?.message} {...register('salaryRange')} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select label="Type" error={errors.type?.message} {...register('type')}>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="remote">Remote</option>
          </Select>
          <Select label="Level" error={errors.level?.message} {...register('level')}>
            <option value="junior">Junior</option>
            <option value="mid">Mid</option>
            <option value="senior">Senior</option>
            <option value="lead">Lead</option>
            <option value="executive">Executive</option>
          </Select>
        </div>

        <Input label="Posted Date" type="date" error={errors.postedDate?.message} {...register('postedDate')} />
        
        <Textarea label="Description" rows={3} error={errors.description?.message} {...register('description')} />
        
        <Textarea 
          label="Requirements" 
          helperText="Enter one requirement per line"
          rows={4} 
          error={errors.requirements?.message} 
          {...register('requirements')} 
        />
        
        <Textarea 
          label="Responsibilities" 
          helperText="Enter one responsibility per line"
          rows={4} 
          error={errors.responsibilities?.message} 
          {...register('responsibilities')} 
        />
        
        <Textarea 
          label="Benefits" 
          helperText="Enter one benefit per line"
          rows={4} 
          error={errors.benefits?.message} 
          {...register('benefits')} 
        />

        <div className="flex justify-end gap-3 pt-4 border-t border-secondary-200 dark:border-secondary-800">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialData ? 'Update Job' : 'Create Job'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
