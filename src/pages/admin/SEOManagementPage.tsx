import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminCard } from '../../components/admin/AdminCard';
import { useNotificationStore } from '../../store/notificationStore';

export function SEOManagementPage() {
  const { addNotification } = useNotificationStore();
  const [seo, setSeo] = useState({
    metaTitle: 'Antitude Corporate | Enterprise AI Solutions',
    metaDescription: 'Transform your business with cutting-edge AI solutions, cloud computing, and data analytics.',
    keywords: 'AI, enterprise, digital transformation, cloud',
    ogImage: '/og-image.png',
    robotsIndex: true,
  });

  const handleSave = () => {
    addNotification({ type: 'success', title: 'SEO updated', message: 'Meta tags and SEO settings saved.' });
  };

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="SEO Management"
        description="Manage meta tags, keywords, and search engine optimization settings."
      />

      <AdminCard padding="lg">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
        >
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">Meta Title</label>
            <input
              type="text"
              value={seo.metaTitle}
              onChange={(e) => setSeo({ ...seo, metaTitle: e.target.value })}
              className="mt-1 block w-full rounded-xl border border-secondary-300 px-3 py-2 text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">Meta Description</label>
            <textarea
              rows={3}
              value={seo.metaDescription}
              onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
              className="mt-1 block w-full rounded-xl border border-secondary-300 px-3 py-2 text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">Keywords</label>
            <input
              type="text"
              value={seo.keywords}
              onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
              className="mt-1 block w-full rounded-xl border border-secondary-300 px-3 py-2 text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">OG Image URL</label>
            <input
              type="text"
              value={seo.ogImage}
              onChange={(e) => setSeo({ ...seo, ogImage: e.target.value })}
              className="mt-1 block w-full rounded-xl border border-secondary-300 px-3 py-2 text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
            />
          </div>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={seo.robotsIndex}
              onChange={(e) => setSeo({ ...seo, robotsIndex: e.target.checked })}
              className="h-4 w-4 rounded border-secondary-300 text-primary-600"
            />
            <span className="text-sm text-secondary-700 dark:text-secondary-300">Allow search engine indexing</span>
          </label>
          <Button type="submit" variant="primary">
            Save SEO Settings
          </Button>
        </form>
      </AdminCard>
    </div>
  );
}
