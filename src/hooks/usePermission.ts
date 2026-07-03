import { useAuthStore } from '../store/authStore';
import type { UserRole } from '../constants/siteConfig';
import type { Permission } from '../constants/permissions';

export function usePermission(requiredRole: UserRole): boolean {
  const hasPermission = useAuthStore((state) => state.hasPermission);
  return hasPermission(requiredRole);
}

export function useCanAccess(permission: Permission): boolean {
  const canAccess = useAuthStore((state) => state.canAccess);
  return canAccess(permission);
}

export function useIsStaff(): boolean {
  const isStaff = useAuthStore((state) => state.isStaff);
  return isStaff();
}

export function useIsAdmin(): boolean {
  return usePermission('administrator');
}

export function useIsContentManager(): boolean {
  return usePermission('content_manager');
}

export function useIsMarketingManager(): boolean {
  return usePermission('marketing_manager');
}
