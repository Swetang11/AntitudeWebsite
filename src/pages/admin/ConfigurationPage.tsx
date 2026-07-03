import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminCard } from '../../components/admin/AdminCard';
import { useNotificationStore } from '../../store/notificationStore';
import { siteConfig } from '../../constants/siteConfig';

export function ConfigurationPage() {
  const { addNotification } = useNotificationStore();
  const [config, setConfig] = useState({
    siteName: siteConfig.name,
    tagline: siteConfig.tagline,
    email: siteConfig.email,
    phone: siteConfig.phone,
    maintenanceMode: false,
  });

  const handleSave = () => {
    addNotification({ type: 'success', title: 'Configuration saved', message: 'Site settings have been updated.' });
  };

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="Configuration Management"
        description="Update global site settings, contact information, and system configuration."
      />

      <AdminCard padding="lg">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">Site Name</label>
              <input
                type="text"
                value={config.siteName}
                onChange={(e) => setConfig({ ...config, siteName: e.target.value })}
                className="mt-1 block w-full rounded-xl border border-secondary-300 px-3 py-2 text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">Tagline</label>
              <input
                type="text"
                value={config.tagline}
                onChange={(e) => setConfig({ ...config, tagline: e.target.value })}
                className="mt-1 block w-full rounded-xl border border-secondary-300 px-3 py-2 text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">Contact Email</label>
              <input
                type="email"
                value={config.email}
                onChange={(e) => setConfig({ ...config, email: e.target.value })}
                className="mt-1 block w-full rounded-xl border border-secondary-300 px-3 py-2 text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">Phone</label>
              <input
                type="text"
                value={config.phone}
                onChange={(e) => setConfig({ ...config, phone: e.target.value })}
                className="mt-1 block w-full rounded-xl border border-secondary-300 px-3 py-2 text-sm dark:border-secondary-600 dark:bg-secondary-800 dark:text-white"
              />
            </div>
          </div>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={config.maintenanceMode}
              onChange={(e) => setConfig({ ...config, maintenanceMode: e.target.checked })}
              className="h-4 w-4 rounded border-secondary-300 text-primary-600"
            />
            <span className="text-sm text-secondary-700 dark:text-secondary-300">Enable maintenance mode</span>
          </label>

          <Button type="submit" variant="primary">
            Save Configuration
          </Button>
        </form>
      </AdminCard>
    </div>
  );
}
