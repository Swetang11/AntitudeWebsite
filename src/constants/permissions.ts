import { ROLES, type UserRole } from './siteConfig';

export const PERMISSIONS = {
  FULL_SYSTEM_ACCESS: 'full_system_access',
  USER_MANAGEMENT: 'user_management',
  CONTENT_APPROVAL: 'content_approval',
  CONFIGURATION_MANAGEMENT: 'configuration_management',
  CREATE_EDIT_BLOGS: 'create_edit_blogs',
  PUBLISH_NEWS: 'publish_news',
  UPLOAD_RESEARCH: 'upload_research',
  MANAGE_PAGES: 'manage_pages',
  SEO_MANAGEMENT: 'seo_management',
  LEAD_TRACKING: 'lead_tracking',
  ANALYTICS_ACCESS: 'analytics_access',
  MANAGE_CAREERS: 'manage_careers',
  MANAGE_PARTNERS: 'manage_partners',
  MANAGE_LEARNING: 'manage_learning',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const PERMISSION_LABELS: Record<Permission, string> = {
  [PERMISSIONS.FULL_SYSTEM_ACCESS]: 'Full System Access',
  [PERMISSIONS.USER_MANAGEMENT]: 'User Management',
  [PERMISSIONS.CONTENT_APPROVAL]: 'Content Approval',
  [PERMISSIONS.CONFIGURATION_MANAGEMENT]: 'Configuration Management',
  [PERMISSIONS.CREATE_EDIT_BLOGS]: 'Create/Edit Blogs',
  [PERMISSIONS.PUBLISH_NEWS]: 'Publish News',
  [PERMISSIONS.UPLOAD_RESEARCH]: 'Upload Research',
  [PERMISSIONS.MANAGE_PAGES]: 'Manage Pages',
  [PERMISSIONS.SEO_MANAGEMENT]: 'SEO Management',
  [PERMISSIONS.LEAD_TRACKING]: 'Lead Tracking',
  [PERMISSIONS.ANALYTICS_ACCESS]: 'Analytics Access',
  [PERMISSIONS.MANAGE_CAREERS]: 'Manage Careers',
  [PERMISSIONS.MANAGE_PARTNERS]: 'Manage Partners',
  [PERMISSIONS.MANAGE_LEARNING]: 'Manage Learning',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  [ROLES.VISITOR]: 'Visitor',
  [ROLES.CONTENT_MANAGER]: 'Content Manager',
  [ROLES.MARKETING_MANAGER]: 'Marketing Manager',
  [ROLES.ADMINISTRATOR]: 'Administrator',
};

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [ROLES.VISITOR]: [],
  [ROLES.ADMINISTRATOR]: Object.values(PERMISSIONS),
  [ROLES.CONTENT_MANAGER]: [
    PERMISSIONS.CREATE_EDIT_BLOGS,
    PERMISSIONS.PUBLISH_NEWS,
    PERMISSIONS.UPLOAD_RESEARCH,
    PERMISSIONS.MANAGE_PAGES,
    PERMISSIONS.MANAGE_CAREERS,
    PERMISSIONS.MANAGE_PARTNERS,
    PERMISSIONS.MANAGE_LEARNING,
  ],
  [ROLES.MARKETING_MANAGER]: [
    PERMISSIONS.SEO_MANAGEMENT,
    PERMISSIONS.LEAD_TRACKING,
    PERMISSIONS.ANALYTICS_ACCESS,
  ],
};

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  [ROLES.VISITOR]: 'Public site visitor with no admin access.',
  [ROLES.ADMINISTRATOR]:
    'Full system access including user management, content approval, and configuration.',
  [ROLES.CONTENT_MANAGER]:
    'Create and edit blogs, publish news, upload research, and manage pages.',
  [ROLES.MARKETING_MANAGER]:
    'Manage SEO, track leads, and access analytics dashboards.',
};

export interface AdminNavItem {
  label: string;
  path: string;
  permission: Permission;
  group: 'overview' | 'administration' | 'content' | 'marketing';
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { label: 'Dashboard', path: '/admin', permission: PERMISSIONS.FULL_SYSTEM_ACCESS, group: 'overview' },
  { label: 'User Management', path: '/admin/users', permission: PERMISSIONS.USER_MANAGEMENT, group: 'administration' },
  { label: 'Content Approval', path: '/admin/content-approval', permission: PERMISSIONS.CONTENT_APPROVAL, group: 'administration' },
  { label: 'Configuration', path: '/admin/configuration', permission: PERMISSIONS.CONFIGURATION_MANAGEMENT, group: 'administration' },
  { label: 'Blogs', path: '/admin/blogs', permission: PERMISSIONS.CREATE_EDIT_BLOGS, group: 'content' },
  { label: 'News', path: '/admin/news', permission: PERMISSIONS.PUBLISH_NEWS, group: 'content' },
  { label: 'Research', path: '/admin/research', permission: PERMISSIONS.UPLOAD_RESEARCH, group: 'content' },
  { label: 'Learning', path: '/admin/learning', permission: PERMISSIONS.MANAGE_LEARNING, group: 'content' },
  { label: 'Careers', path: '/admin/careers', permission: PERMISSIONS.MANAGE_CAREERS, group: 'content' },
  { label: 'Partners', path: '/admin/partners', permission: PERMISSIONS.MANAGE_PARTNERS, group: 'content' },
  { label: 'SEO', path: '/admin/seo', permission: PERMISSIONS.SEO_MANAGEMENT, group: 'marketing' },
  { label: 'Lead Tracking', path: '/admin/leads', permission: PERMISSIONS.LEAD_TRACKING, group: 'marketing' },
  { label: 'Analytics', path: '/admin/analytics', permission: PERMISSIONS.ANALYTICS_ACCESS, group: 'marketing' },
];

export const ADMIN_NAV_GROUPS = {
  overview: 'Overview',
  administration: 'Administration',
  content: 'Content',
  marketing: 'Marketing',
} as const;

export const STAFF_PERMISSIONS: Permission[] = [
  ...ROLE_PERMISSIONS[ROLES.CONTENT_MANAGER],
  ...ROLE_PERMISSIONS[ROLES.MARKETING_MANAGER],
  ...ROLE_PERMISSIONS[ROLES.ADMINISTRATOR],
];

export function getPermissionsForRole(role: UserRole): Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}
