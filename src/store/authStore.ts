import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserRole } from '../constants/siteConfig';
import { ROLES } from '../constants/siteConfig';
import type { Permission } from '../constants/permissions';
import { getPermissionsForRole } from '../constants/permissions';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  originalRole: UserRole | null;
  setUser: (user: AuthUser, token: string) => void;
  clearAuth: () => void;
  setLoading: (loading: boolean) => void;
  hasPermission: (requiredRole: UserRole) => boolean;
  canAccess: (permission: Permission) => boolean;
  isStaff: () => boolean;
  assumeRole: (role: UserRole) => void;
  restoreOriginalRole: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      originalRole: null,
      setUser: (user, token) => {
        localStorage.setItem('auth_token', token);
        set({ user, token, isAuthenticated: true, originalRole: null });
      },
      clearAuth: () => {
        localStorage.removeItem('auth_token');
        set({ user: null, token: null, isAuthenticated: false, originalRole: null });
      },
      setLoading: (loading) => set({ isLoading: loading }),
      hasPermission: (requiredRole) => {
        const { user } = get();
        if (!user) return false;
        if (user.role === ROLES.ADMINISTRATOR) return true;
        if (requiredRole === ROLES.VISITOR) return true;
        return user.role === requiredRole;
      },
      canAccess: (permission) => {
        const { user } = get();
        if (!user) return false;
        return getPermissionsForRole(user.role).includes(permission);
      },
      isStaff: () => {
        const { user } = get();
        return !!user && user.role !== ROLES.VISITOR;
      },
      assumeRole: (role) => {
        const { user, originalRole } = get();
        if (!user) return;
        
        // If we haven't assumed a role yet, store the current role as original
        const newOriginalRole = originalRole || user.role;
        set({ user: { ...user, role }, originalRole: newOriginalRole });
      },
      restoreOriginalRole: () => {
        const { user, originalRole } = get();
        if (!user || !originalRole) return;
        set({ user: { ...user, role: originalRole }, originalRole: null });
      },
    }),
    { 
      name: 'auth-storage', 
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated,
        originalRole: state.originalRole 
      }) 
    }
  )
);
