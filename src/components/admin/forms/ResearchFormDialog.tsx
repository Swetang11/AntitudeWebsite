import { useEffect, useState } from 'react';
import { Dialog } from '../../ui/Dialog';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Button } from '../../ui/Button';
import { FileUploadZone } from '../../ui/FileUploadZone';
import type { Research } from '../../../types';
import type { CreateResearchInput } from '../../../services/endpoints/research';

interface ResearchFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateResearchInput) => Promise<void>;
  research?: Research | null;
  isLoading?: boolean;
}

const emptyForm = (): CreateResearchInput => ({
  title: '',
  summary: '',
  authors: '',
  category: '',
  tags: '',
  pdfUrl: '',
  imageUrl: '',
  publishDate: new Date().toISOString().split('T')[0],
  readTime: 15,
  status: 'draft',
});

export function ResearchFormDialog({ isOpen, onClose, onSubmit, research, isLoading }: ResearchFormDialogProps) {
  const [form, setForm] = useState<CreateResearchInput>(emptyForm());
  const isEdit = !!research;

  useEffect(() => {
    if (isOpen) {
      setForm(
        research
          ? {
              title: research.title,
              summary: research.summary,
              authors: research.authors.join(', '),
              category: research.category,
              tags: research.tags.join(', '),
              pdfUrl: research.pdfUrl,
              imageUrl: research.imageUrl,
              publishDate: research.publishDate,
              readTime: research.readTime,
              status: research.status,
            }
          : emptyForm()
      );
    }
  }, [isOpen, research]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  const set = (field: keyof CreateResearchInput, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Research' : 'Upload Research'}
      description={isEdit ? 'Update the research publication details.' : 'Add a new research publication.'}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Research Title" value={form.title} onChange={(e) => set('title', e.target.value)} required />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Category" value={form.category} onChange={(e) => set('category', e.target.value)} required />
          <Input label="Author" value={form.authors} onChange={(e) => set('authors', e.target.value)} placeholder="Dr. Jane Doe, Dr. John Smith" helperText="Comma-separated" required />
        </div>
        <Textarea label="Summary" value={form.summary} onChange={(e) => set('summary', e.target.value)} rows={3} required />
        <Input label="Tags" value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="AI, NLP" helperText="Comma-separated" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input label="Publish Date" type="date" value={form.publishDate} onChange={(e) => set('publishDate', e.target.value)} required />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">Status</label>
            <select
              value={form.status}
              onChange={(e) => set('status', e.target.value)}
              className="w-full rounded-lg border border-secondary-200 bg-white px-4 py-2.5 text-sm text-secondary-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-secondary-700 dark:bg-secondary-900 dark:text-white"
              required
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <Input label="Read Time (min)" type="number" min={1} value={form.readTime} onChange={(e) => set('readTime', parseInt(e.target.value, 10) || 1)} required />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-2">
          <FileUploadZone
            label="Attachment"
            accept=".pdf"
            type="document"
            value={form.pdfUrl}
            onChange={(url) => set('pdfUrl', url)}
            helperText="Upload the PDF document"
          />
          <FileUploadZone
            label="Cover Image"
            accept="image/*"
            type="image"
            value={form.imageUrl}
            onChange={(url) => set('imageUrl', url)}
            helperText="Upload a thumbnail or cover image"
          />
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            {isEdit ? 'Save Changes' : 'Upload'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
