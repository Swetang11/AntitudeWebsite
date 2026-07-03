import { useEffect, useState } from 'react';
import { Dialog } from '../../ui/Dialog';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Button } from '../../ui/Button';
import type { Blog } from '../../../types';
import type { CreateBlogInput } from '../../../services/endpoints/blogs';

interface BlogFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateBlogInput) => Promise<void>;
  blog?: Blog | null;
  isLoading?: boolean;
}

const emptyForm = (): CreateBlogInput => ({
  title: '',
  excerpt: '',
  content: '',
  category: '',
  tags: '',
  imageUrl: '',
  publishDate: new Date().toISOString().split('T')[0],
  readTime: 5,
});

export function BlogFormDialog({ isOpen, onClose, onSubmit, blog, isLoading }: BlogFormDialogProps) {
  const [form, setForm] = useState<CreateBlogInput>(emptyForm());
  const isEdit = !!blog;

  useEffect(() => {
    if (isOpen) {
      setForm(
        blog
          ? {
              title: blog.title,
              excerpt: blog.excerpt,
              content: blog.content,
              category: blog.category,
              tags: blog.tags.join(', '),
              imageUrl: blog.imageUrl,
              publishDate: blog.publishDate,
              readTime: blog.readTime,
            }
          : emptyForm()
      );
    }
  }, [isOpen, blog]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  const set = (field: keyof CreateBlogInput, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Blog Post' : 'New Blog Post'}
      description={isEdit ? 'Update the blog post details below.' : 'Fill in the details to create a new blog post.'}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Title" value={form.title} onChange={(e) => set('title', e.target.value)} required />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Category" value={form.category} onChange={(e) => set('category', e.target.value)} required />
          <Input label="Tags" value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="AI, Enterprise" helperText="Comma-separated" />
        </div>
        <Textarea label="Excerpt" value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)} rows={2} required />
        <Textarea label="Content" value={form.content} onChange={(e) => set('content', e.target.value)} rows={5} required />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input label="Publish Date" type="date" value={form.publishDate} onChange={(e) => set('publishDate', e.target.value)} required />
          <Input label="Read Time (min)" type="number" min={1} value={form.readTime} onChange={(e) => set('readTime', parseInt(e.target.value, 10) || 1)} required />
          <Input label="Image URL" value={form.imageUrl} onChange={(e) => set('imageUrl', e.target.value)} placeholder="https://..." />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            {isEdit ? 'Save Changes' : 'Create Post'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
