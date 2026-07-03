import { useState } from 'react';
import { NavLink, Outlet, Navigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  Settings,
  FileText,
  Newspaper,
  BookOpen,
  Layout,
  Search,
  Target,
  BarChart3,
  Menu,
  X,
  ChevronRight,
  LogOut,
  ExternalLink,
  UserCircle,
  Briefcase,
  Handshake,
  GraduationCap,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
  ADMIN_NAV_GROUPS,
  ADMIN_NAV_ITEMS,
  ROLE_LABELS,
  type AdminNavItem,
} from '../../constants/permissions';
import { cn } from '../../utils/cn';
import { ThemeToggle } from '../theme/ThemeToggle';
import { ROLES } from '../../constants/siteConfig';

const NAV_ICONS: Record<string, React.ElementType> = {
  Dashboard: LayoutDashboard,
  'User Management': Users,
  'Content Approval': CheckSquare,
  Configuration: Settings,
  Blogs: FileText,
  News: Newspaper,
  Research: BookOpen,
  Pages: Layout,
  Learning: GraduationCap,
  Careers: Briefcase,
  Partners: Handshake,
  SEO: Search,
  'Lead Tracking': Target,
  Analytics: BarChart3,
};

const PAGE_TITLES: Record<string, string> = {
  '/admin': 'Dashboard',
  '/admin/users': 'User Management',
  '/admin/content-approval': 'Content Approval',
  '/admin/configuration': 'Configuration',
  '/admin/blogs': 'Blogs',
  '/admin/news': 'News',
  '/admin/research': 'Research',
  '/admin/pages': 'Pages',
  '/admin/learning': 'Learning',
  '/admin/careers': 'Careers',
  '/admin/partners': 'Partners',
  '/admin/seo': 'SEO',
  '/admin/leads': 'Lead Tracking',
  '/admin/analytics': 'Analytics',
};

function getVisibleNavItems(canAccess: (permission: AdminNavItem['permission']) => boolean) {
  const groups = Object.keys(ADMIN_NAV_GROUPS) as (keyof typeof ADMIN_NAV_GROUPS)[];
  return groups
    .map((group) => ({
      group,
      label: ADMIN_NAV_GROUPS[group],
      items: ADMIN_NAV_ITEMS.filter((item) => {
        if (item.group !== group) return false;
        if (item.path === '/admin') return true;
        return canAccess(item.permission);
      }),
    }))
    .filter((section) => section.items.length > 0);
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const canAccess = useAuthStore((s) => s.canAccess);
  const navSections = getVisibleNavItems(canAccess);

  return (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
      {navSections.map((section) => (
        <div key={section.group}>
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-secondary-400">
            {section.label}
          </p>
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const Icon = NAV_ICONS[item.label] ?? LayoutDashboard;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/admin'}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                        isActive
                          ? 'bg-primary-600 text-white shadow-sm shadow-primary-600/25'
                          : 'text-secondary-600 hover:bg-secondary-100 hover:text-secondary-900 dark:text-secondary-400 dark:hover:bg-secondary-800 dark:hover:text-white'
                      )
                    }
                  >
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-colors',
                        'group-[.active]:text-white'
                      )}
                    />
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AdminLayout() {
  const { user, isStaff, clearAuth, assumeRole, restoreOriginalRole, originalRole } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  if (!isStaff()) {
    return <Navigate to="/" replace />;
  }

  const pageTitle = PAGE_TITLES[location.pathname] ?? 'Admin';

  return (
    <div className="min-h-screen bg-secondary-100/60 dark:bg-secondary-950">
      <div className="mx-auto flex max-w-[1600px]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-secondary-200/80 bg-white dark:border-secondary-800 dark:bg-secondary-900 lg:flex">
          <div className="border-b border-secondary-200/80 px-5 py-5 dark:border-secondary-800">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
                <LayoutDashboard className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-secondary-900 dark:text-white">Antitude</p>
                <p className="text-[10px] font-medium uppercase tracking-wider text-secondary-400">Admin Console</p>
              </div>
            </div>
          </div>

          <SidebarNav />


        </aside>

        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-secondary-900/50 backdrop-blur-sm lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white shadow-xl dark:bg-secondary-900 lg:hidden"
              >
                <div className="flex items-center justify-between border-b border-secondary-200 px-5 py-4 dark:border-secondary-800">
                  <p className="font-bold text-secondary-900 dark:text-white">Admin Console</p>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-lg p-1.5 text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <SidebarNav onNavigate={() => setSidebarOpen(false)} />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-secondary-200/80 bg-white/80 px-4 py-3 backdrop-blur-md dark:border-secondary-800 dark:bg-secondary-900/80 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-secondary-600 hover:bg-secondary-100 lg:hidden dark:text-secondary-400 dark:hover:bg-secondary-800"
            >
              <Menu className="h-5 w-5" />
            </button>

            <nav className="flex items-center gap-1.5 text-sm">
              <span className="text-secondary-400">Admin</span>
              <ChevronRight className="h-3.5 w-3.5 text-secondary-300" />
              <span className="font-medium text-secondary-900 dark:text-white">{pageTitle}</span>
            </nav>

            <div className="ml-auto flex items-center gap-3">
              <div>
                <ThemeToggle size="sm" />
              </div>
              
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-secondary-900"
                >
                  <img src={user?.avatar} alt={user?.name} className="h-8 w-8 rounded-full bg-secondary-200" />
                  <span className="hidden text-sm font-medium text-secondary-700 dark:text-secondary-200 sm:block">
                    {user?.name}
                  </span>
                </button>
                
                <AnimatePresence>
                  {profileOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-56 z-50 overflow-hidden rounded-xl border border-secondary-200 bg-white shadow-xl dark:border-secondary-800 dark:bg-secondary-900 sm:w-64"
                      >
                        <div className="px-4 py-3 border-b border-secondary-100 dark:border-secondary-800 bg-secondary-50/50 dark:bg-secondary-800/20">
                          <p className="text-sm font-semibold text-secondary-900 dark:text-white truncate">{user?.name}</p>
                          <p className="text-xs text-secondary-500 truncate mt-0.5">{user?.role ? ROLE_LABELS[user.role] : ''}</p>
                        </div>
                        
                        <div className="p-1">
                          {user?.role === ROLES.ADMINISTRATOR && (
                            <button
                              type="button"
                              onClick={() => {
                                setProfileOpen(false);
                                assumeRole(ROLES.VISITOR);
                                navigate('/');
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-secondary-700 transition-colors hover:bg-secondary-100 dark:text-secondary-300 dark:hover:bg-secondary-800 whitespace-nowrap"
                            >
                              <UserCircle className="h-5 w-5 sm:h-4 sm:w-4" />
                              View as Normal User
                            </button>
                          )}
                          
                          <button
                            type="button"
                            onClick={() => {
                              setProfileOpen(false);
                              clearAuth();
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-error-600 transition-colors hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-900/20 whitespace-nowrap"
                          >
                            <LogOut className="h-5 w-5 sm:h-4 sm:w-4" />
                            Sign out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
