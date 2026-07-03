import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../../ui/Modal';
import { Input, Textarea, Select } from '../../ui';
import { Button } from '../../ui/Button';
import type { CreateLearnItemInput } from '../../../services/mock/contentStore';
import type { LearnItem } from '../../../types';

const DEFAULT_LEARN_IMAGE = 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800';

const learnSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  type: z.enum(['blog', 'tutorial', 'video', 'course', 'guide']),
  category: z.string().min(1, 'Category is required'),
  excerpt: z.string().min(10, 'Excerpt is required'),
  content: z.string().min(20, 'Content is required'),
  tags: z.string().min(1, 'At least one tag is required'),
  publishDate: z.string().min(1, 'Publish Date is required'),
  readTime: z.number().min(1, 'Read time must be at least 1 minute'),
  imageUrl: z.string().url('Must be a valid image URL').or(z.literal('')),
  videoUrl: z.string().url('Must be a valid video URL').optional().or(z.literal('')),
  courseLink: z.string().url('Must be a valid course link').optional().or(z.literal('')),
});

type LearnFormData = z.infer<typeof learnSchema>;

interface LearnFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateLearnItemInput) => Promise<void>;
  initialData?: LearnItem | null;
}

export function LearnFormDialog({ isOpen, onClose, onSubmit, initialData }: LearnFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LearnFormData>({
    resolver: zodResolver(learnSchema),
    defaultValues: {
      type: 'tutorial',
      publishDate: new Date().toISOString().split('T')[0],
      readTime: 5,
    },
  });

  const selectedType = watch('type');

  useEffect(() => {
    if (initialData && isOpen) {
      reset({
        title: initialData.title,
        type: initialData.type,
        category: initialData.category,
        excerpt: initialData.excerpt,
        content: initialData.content,
        tags: initialData.tags.join(', '),
        publishDate: initialData.publishDate,
        readTime: initialData.readTime,
        imageUrl: initialData.imageUrl,
        videoUrl: initialData.videoUrl || '',
        courseLink: initialData.courseLink || '',
      });
    } else if (!isOpen) {
      reset();
    }
  }, [initialData, isOpen, reset]);

  const handleFormSubmit = async (data: LearnFormData) => {
    await onSubmit({
      ...data,
      imageUrl: data.imageUrl || DEFAULT_LEARN_IMAGE,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Resource' : 'Add New Resource'}
      size="xl"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Title" error={errors.title?.message} {...register('title')} />
          <Select label="Type" error={errors.type?.message} {...register('type')}>
            <option value="tutorial">Tutorial</option>
            <option value="blog">Blog</option>
            <option value="video">Video</option>
            <option value="course">Course</option>
            <option value="guide">Guide</option>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Category" placeholder="e.g., Development" error={errors.category?.message} {...register('category')} />
          <Input label="Tags" placeholder="React, UI, UX (comma separated)" error={errors.tags?.message} {...register('tags')} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Publish Date" type="date" error={errors.publishDate?.message} {...register('publishDate')} />
          <Input label="Read/Watch Time (mins)" type="number" error={errors.readTime?.message} {...register('readTime', { valueAsNumber: true })} />
        </div>

        <Input 
          label="Thumbnail Image URL" 
          placeholder="Leave blank for default placeholder image"
          error={errors.imageUrl?.message} 
          {...register('imageUrl')} 
        />

        {selectedType === 'video' && (
          <Input 
            label="Video URL" 
            placeholder="https://youtube.com/..."
            error={errors.videoUrl?.message} 
            {...register('videoUrl')} 
          />
        )}

        {selectedType === 'course' && (
          <Input 
            label="Course Link" 
            placeholder="https://coursera.org/..."
            error={errors.courseLink?.message} 
            {...register('courseLink')} 
          />
        )}

        <Textarea label="Excerpt" rows={2} error={errors.excerpt?.message} {...register('excerpt')} />
        <Textarea label="Full Content" rows={6} error={errors.content?.message} {...register('content')} />

        <div className="flex justify-end gap-3 pt-4 border-t border-secondary-200 dark:border-secondary-800">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialData ? 'Update Resource' : 'Create Resource'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
