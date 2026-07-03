import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import type { UserRole } from '../../constants/siteConfig';
import type { Permission } from '../../constants/permissions';
import { Spinner } from '../ui/Spinner';

interface ProtectedRouteProps {
  requiredRole?: UserRole;
  requiredPermission?: Permission;
}

export function ProtectedRoute({ requiredRole, requiredPermission }: ProtectedRouteProps) {
  const { isAuthenticated, hasPermission, canAccess, isStaff, isLoading } = useAuthStore();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && !hasPermission(requiredRole)) {
    return <Navigate to="/" replace />;
  }

  if (requiredPermission && !canAccess(requiredPermission)) {
    return <Navigate to="/admin" replace />;
  }

  if (!requiredRole && !requiredPermission && !isStaff()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
