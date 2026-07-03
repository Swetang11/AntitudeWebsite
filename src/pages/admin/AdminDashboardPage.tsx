import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  FileText,
  BarChart3,
  Settings,
  CheckSquare,
  ArrowRight,
  Shield,
  Clock,
  ShieldAlert,
  UserPlus,
  Database,
  Activity
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import {
  PERMISSIONS,
  PERMISSION_LABELS,
  getPermissionsForRole,
} from '../../constants/permissions';
import { ROLES } from '../../constants/siteConfig';
import { PermissionGate } from '../../components/admin/PermissionGate';
import { AdminCard, AdminCardHeader } from '../../components/admin/AdminCard';
import { AdminStatCard } from '../../components/admin/AdminStatCard';
import { TrafficChart } from '../../components/admin/analytics/TrafficChart';
import { systemActivities } from '../../services/mock/data';
import { formatRelativeDate } from '../../utils/formatDate';
import { cn } from '../../utils/cn';

const QUICK_LINKS = [
  { label: 'User Management', path: '/admin/users', permission: PERMISSIONS.USER_MANAGEMENT, icon: Users, color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' },
  { label: 'Content Approval', path: '/admin/content-approval', permission: PERMISSIONS.CONTENT_APPROVAL, icon: CheckSquare, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
  { label: 'Blogs', path: '/admin/blogs', permission: PERMISSIONS.CREATE_EDIT_BLOGS, icon: FileText, color: 'bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400' },
  { label: 'Analytics', path: '/admin/analytics', permission: PERMISSIONS.ANALYTICS_ACCESS, icon: BarChart3, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { label: 'Configuration', path: '/admin/configuration', permission: PERMISSIONS.CONFIGURATION_MANAGEMENT, icon: Settings, color: 'bg-secondary-100 text-secondary-600 dark:bg-secondary-800 dark:text-secondary-400' },
];

const mockTraffic = [
  { label: 'Mon', value: 2800 },
  { label: 'Tue', value: 3200 },
  { label: 'Wed', value: 2900 },
  { label: 'Thu', value: 4100 },
  { label: 'Fri', value: 3800 },
  { label: 'Sat', value: 2200 },
  { label: 'Sun', value: 2531 },
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'content': return FileText;
    case 'security': return ShieldAlert;
    case 'user': return UserPlus;
    case 'system': return Database;
    default: return Activity;
  }
};

const getActivityColor = (status: string) => {
  switch (status) {
    case 'success': return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400';
    case 'warning': return 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400';
    case 'info': return 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400';
    default: return 'bg-secondary-50 text-secondary-600 dark:bg-secondary-800 dark:text-secondary-400';
  }
};

export function AdminDashboardPage() {
  const { user, canAccess } = useAuthStore();
  const userPermissions = user ? getPermissionsForRole(user.role) : [];
  const visibleLinks = QUICK_LINKS.filter((link) => canAccess(link.permission));

  return (
    <div className="space-y-6">
      {/* Premium Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 p-6 text-white sm:p-8"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, {user?.name?.split(' ')[0] ?? 'Admin'}
            </h1>
            <p className="mt-2 max-w-xl text-primary-100">
              {user?.role === ROLES.ADMINISTRATOR
                ? 'Manage your platform resources below.'
                : `Manage your ${userPermissions.length} active modules below.`}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Main KPI Stats */}
      <PermissionGate permission={PERMISSIONS.FULL_SYSTEM_ACCESS}>
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <AdminStatCard label="Team Members" value="4" change="3 active roles" trend="neutral" icon={Users} />
          <AdminStatCard label="Pending Approvals" value="3" change="Requires review" trend="neutral" icon={CheckSquare} iconColor="bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" />
        </motion.div>
      </PermissionGate>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Traffic & Quick Links */}
        <div className="space-y-6 lg:col-span-2">
          {/* Quick Access Links */}
          {visibleLinks.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="mb-3 text-sm font-semibold text-secondary-900 dark:text-white">Quick Access Modules</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visibleLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-soft ring-1 ring-secondary-200/80 transition-all hover:-translate-y-1 hover:shadow-soft-md hover:ring-primary-200 dark:bg-secondary-900 dark:ring-secondary-700 dark:hover:ring-primary-800"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-110', link.color)}>
                        <link.icon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-secondary-900 dark:text-white">{link.label}</p>
                        <p className="text-xs text-secondary-500 mt-0.5">Manage {link.label.toLowerCase()}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-secondary-300 transition-transform group-hover:translate-x-1 group-hover:text-primary-500" />
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

         
        </div>

        {/* Right Column: Activity Feed & Permissions */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <AdminCard padding="lg" className="h-full">
              <AdminCardHeader 
                title="Recent Activity" 
                description="Latest system events"
                action={<Clock className="h-4 w-4 text-secondary-400" />}
              />
              <div className="mt-6 flow-root">
                <ul className="-mb-8">
                  {systemActivities.map((activity, activityIdx) => {
                    const Icon = getActivityIcon(activity.type);
                    return (
                      <li key={activity.id}>
                        <div className="relative pb-8">
                          {activityIdx !== systemActivities.length - 1 ? (
                            <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-secondary-200 dark:bg-secondary-800" aria-hidden="true" />
                          ) : null}
                          <div className="relative flex space-x-3">
                            <div>
                              <span className={cn('h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white dark:ring-secondary-900', getActivityColor(activity.status))}>
                                <Icon className="h-4 w-4" aria-hidden="true" />
                              </span>
                            </div>
                            <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                              <div>
                                <p className="text-sm text-secondary-900 dark:text-white">
                                  {activity.message}
                                </p>
                                <p className="text-xs text-secondary-500 mt-1">
                                  by <span className="font-medium">{activity.user}</span>
                                </p>
                              </div>
                              <div className="whitespace-nowrap text-right text-xs text-secondary-500">
                                {formatRelativeDate(activity.timestamp)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </AdminCard>
          </motion.div>


        </div>
      </div>
    </div>
  );
}
