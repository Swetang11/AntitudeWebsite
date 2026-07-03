import { useEffect, useState } from 'react';
import { Dialog } from '../../ui/Dialog';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Button } from '../../ui/Button';
import type { News } from '../../../types';
import type { CreateNewsInput } from '../../../services/endpoints/news';

interface NewsFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateNewsInput) => Promise<void>;
  news?: News | null;
  isLoading?: boolean;
}

const emptyForm = (): CreateNewsInput => ({
  title: '',
  excerpt: '',
  content: '',
  category: '',
  imageUrl: '',
  publishDate: new Date().toISOString().split('T')[0],
  featured: false,
});

export function NewsFormDialog({ isOpen, onClose, onSubmit, news, isLoading }: NewsFormDialogProps) {
  const [form, setForm] = useState<CreateNewsInput>(emptyForm());
  const isEdit = !!news;

  useEffect(() => {
    if (isOpen) {
      setForm(
        news
          ? {
              title: news.title,
              excerpt: news.excerpt,
              content: news.content,
              category: news.category,
              imageUrl: news.imageUrl,
              publishDate: news.publishDate,
              featured: news.featured,
            }
          : emptyForm()
      );
    }
  }, [isOpen, news]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  const set = <K extends keyof CreateNewsInput>(field: K, value: CreateNewsInput[K]) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit News Article' : 'Publish News'}
      description={isEdit ? 'Update the news article details.' : 'Create a new news article for publication.'}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Title" value={form.title} onChange={(e) => set('title', e.target.value)} required />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Category" value={form.category} onChange={(e) => set('category', e.target.value)} required />
          <Input label="Publish Date" type="date" value={form.publishDate} onChange={(e) => set('publishDate', e.target.value)} required />
        </div>
        <Textarea label="Excerpt" value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)} rows={2} required />
        <Textarea label="Content" value={form.content} onChange={(e) => set('content', e.target.value)} rows={5} required />
        <Input label="Image URL" value={form.imageUrl} onChange={(e) => set('imageUrl', e.target.value)} placeholder="https://..." />
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => set('featured', e.target.checked)}
            className="h-4 w-4 rounded border-secondary-300 text-primary-600"
          />
          <span className="text-sm text-secondary-700 dark:text-secondary-300">Feature on homepage</span>
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            {isEdit ? 'Save Changes' : 'Publish'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
