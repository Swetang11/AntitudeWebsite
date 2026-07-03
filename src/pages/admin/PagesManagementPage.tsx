import { Pencil } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';

const pages = [
  { id: '1', title: 'Home', path: '/', status: 'published' as const },
  { id: '2', title: 'About', path: '/about', status: 'published' as const },
  { id: '3', title: 'Services', path: '/services', status: 'published' as const },
  { id: '4', title: 'Contact', path: '/contact', status: 'published' as const },
  { id: '5', title: 'Careers', path: '/careers', status: 'draft' as const },
];

export function PagesManagementPage() {
  return (
    <div className="space-y-4">
      <AdminPageHeader title="Pages Management" description="Manage static pages and their content." />

      <AdminTable>
        <AdminTableHead>
          <tr>
            <AdminTh>Page</AdminTh>
            <AdminTh>Path</AdminTh>
            <AdminTh>Status</AdminTh>
            <AdminTh className="text-right">Actions</AdminTh>
          </tr>
        </AdminTableHead>
        <AdminTableBody>
          {pages.map((page) => (
            <AdminTr key={page.id}>
              <AdminTd className="font-medium !text-secondary-900 dark:!text-white">{page.title}</AdminTd>
              <AdminTd>{page.path}</AdminTd>
              <AdminTd>
                <Badge variant={page.status === 'published' ? 'success' : 'warning'} className="capitalize">
                  {page.status}
                </Badge>
              </AdminTd>
              <AdminTd className="text-right">
                <Button variant="ghost" size="sm" leftIcon={<Pencil className="h-3.5 w-3.5" />}>
                  Edit
                </Button>
              </AdminTd>
            </AdminTr>
          ))}
        </AdminTableBody>
      </AdminTable>
    </div>
  );
}
