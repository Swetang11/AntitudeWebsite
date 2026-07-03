import { Badge } from '../../components/ui/Badge';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminStatCard } from '../../components/admin/AdminStatCard';
import { AdminTable, AdminTableHead, AdminTableBody, AdminTh, AdminTd, AdminTr } from '../../components/admin/AdminTable';
import { Target, Sparkles, UserCheck } from 'lucide-react';

const leads = [
  { id: '1', name: 'John Smith', email: 'john@acme.com', company: 'Acme Corp', source: 'Contact Form', date: '2026-06-29', status: 'new' as const },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@tech.io', company: 'Tech.io', source: 'Newsletter', date: '2026-06-28', status: 'contacted' as const },
  { id: '3', name: 'Mike Chen', email: 'mike@startup.co', company: 'Startup Co', source: 'Services Page', date: '2026-06-27', status: 'qualified' as const },
  { id: '4', name: 'Emily Davis', email: 'emily@enterprise.com', company: 'Enterprise Ltd', source: 'Contact Form', date: '2026-06-26', status: 'new' as const },
];

const statusVariant = {
  new: 'primary' as const,
  contacted: 'warning' as const,
  qualified: 'success' as const,
};

export function LeadTrackingPage() {
  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="Lead Tracking"
        description="Track and manage leads from contact forms, newsletters, and landing pages."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <AdminStatCard label="Total Leads" value={String(leads.length)} icon={Target} />
        <AdminStatCard label="New This Week" value="2" change="+1 from last week" trend="up" icon={Sparkles} iconColor="bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" />
        <AdminStatCard label="Qualified" value="1" change="25% conversion" trend="up" icon={UserCheck} iconColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" />
      </div>

      <AdminTable>
        <AdminTableHead>
          <tr>
            <AdminTh>Lead</AdminTh>
            <AdminTh>Company</AdminTh>
            <AdminTh>Source</AdminTh>
            <AdminTh>Date</AdminTh>
            <AdminTh>Status</AdminTh>
          </tr>
        </AdminTableHead>
        <AdminTableBody>
          {leads.map((lead) => (
            <AdminTr key={lead.id}>
              <AdminTd className="!whitespace-normal">
                <p className="font-medium text-secondary-900 dark:text-white">{lead.name}</p>
                <p className="text-xs text-secondary-500">{lead.email}</p>
              </AdminTd>
              <AdminTd>{lead.company}</AdminTd>
              <AdminTd>{lead.source}</AdminTd>
              <AdminTd>{lead.date}</AdminTd>
              <AdminTd>
                <Badge variant={statusVariant[lead.status]} className="capitalize">
                  {lead.status}
                </Badge>
              </AdminTd>
            </AdminTr>
          ))}
        </AdminTableBody>
      </AdminTable>
    </div>
  );
}
