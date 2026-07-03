import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../../ui/Modal';
import { Input, Textarea, Select } from '../../ui';
import { Button } from '../../ui/Button';
import type { CreatePartnerInput } from '../../../services/mock/contentStore';
import type { Partner } from '../../../types';

const DEFAULT_PARTNER_LOGO = 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=100';

const partnerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(10, 'Description is required'),
  website: z.string().url('Must be a valid URL'),
  logo: z.string().url('Must be a valid image URL').or(z.literal('')),
  partnershipType: z.enum(['technology', 'strategic', 'research', 'integration']),
  status: z.enum(['active', 'inactive', 'pending']),
});

type PartnerFormData = z.infer<typeof partnerSchema>;

interface PartnerFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreatePartnerInput) => Promise<void>;
  initialData?: Partner | null;
}

export function PartnerFormDialog({ isOpen, onClose, onSubmit, initialData }: PartnerFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PartnerFormData>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      partnershipType: 'strategic',
      status: 'active',
    },
  });

  useEffect(() => {
    if (initialData && isOpen) {
      reset({
        name: initialData.name,
        description: initialData.description,
        website: initialData.website,
        logo: initialData.logo,
        partnershipType: initialData.partnershipType,
        status: initialData.status,
      });
    } else if (!isOpen) {
      reset();
    }
  }, [initialData, isOpen, reset]);

  const handleFormSubmit = async (data: PartnerFormData) => {
    await onSubmit({
      ...data,
      logo: data.logo || DEFAULT_PARTNER_LOGO,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Partner' : 'Add New Partner'}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <Input label="Partner Name" error={errors.name?.message} {...register('name')} />
        
        <Input 
          label="Website" 
          placeholder="https://example.com"
          error={errors.website?.message} 
          {...register('website')} 
        />
        
        <Input 
          label="Logo URL" 
          placeholder="Leave blank for default placeholder image"
          error={errors.logo?.message} 
          {...register('logo')} 
        />

        <div className="grid grid-cols-2 gap-4">
          <Select label="Partnership Type" error={errors.partnershipType?.message} {...register('partnershipType')}>
            <option value="technology">Technology</option>
            <option value="strategic">Strategic</option>
            <option value="research">Research</option>
            <option value="integration">Integration</option>
          </Select>
          
          <Select label="Status" error={errors.status?.message} {...register('status')}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </Select>
        </div>

        <Textarea 
          label="Description" 
          rows={3} 
          error={errors.description?.message} 
          {...register('description')} 
        />

        <div className="flex justify-end gap-3 pt-4 border-t border-secondary-200 dark:border-secondary-800">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialData ? 'Update Partner' : 'Create Partner'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
