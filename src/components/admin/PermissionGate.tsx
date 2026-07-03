import type { Permission } from '../../constants/permissions';
import { useAuthStore } from '../../store/authStore';

interface PermissionGateProps {
  permission: Permission | Permission[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function PermissionGate({ permission, children, fallback = null }: PermissionGateProps) {
  const canAccess = useAuthStore((state) => state.canAccess);
  const permissions = Array.isArray(permission) ? permission : [permission];
  const allowed = permissions.some((p) => canAccess(p));

  return allowed ? <>{children}</> : <>{fallback}</>;
}
