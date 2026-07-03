import apiClient from '../api/axios';
import { AuthUser } from '../../store/authStore';
import { ROLES } from '../../constants/siteConfig';

export interface LoginResponse {
  user: AuthUser;
  token: string;
}

const mockAccounts: Record<string, { password: string; user: AuthUser }> = {
  'admin@antitude.com': {
    password: 'password',
    user: {
      id: '1',
      name: 'Admin User',
      email: 'admin@antitude.com',
      role: ROLES.ADMINISTRATOR,
      avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
    },
  },
  'content@antitude.com': {
    password: 'password',
    user: {
      id: '2',
      name: 'Content Manager',
      email: 'content@antitude.com',
      role: ROLES.CONTENT_MANAGER,
      avatar: 'https://ui-avatars.com/api/?name=Content+Manager&background=7c3aed&color=fff',
    },
  },
  'marketing@antitude.com': {
    password: 'password',
    user: {
      id: '3',
      name: 'Marketing Manager',
      email: 'marketing@antitude.com',
      role: ROLES.MARKETING_MANAGER,
      avatar: 'https://ui-avatars.com/api/?name=Marketing+Manager&background=ea580c&color=fff',
    },
  },
  'user@antitude.com': {
    password: 'password',
    user: {
      id: '4',
      name: 'Normal User',
      email: 'user@antitude.com',
      role: ROLES.VISITOR,
      avatar: 'https://ui-avatars.com/api/?name=Normal+User&background=22c55e&color=fff',
    },
  },
};

export const authApi = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    try {
      const res = await apiClient.post<LoginResponse>('/auth/login', { email, password });
      return res.data;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const account = mockAccounts[email];
      if (account && account.password === password) {
        return {
          user: { ...account.user, email },
          token: `mock-jwt-token-${account.user.role}`,
        };
      }

      throw new Error('Invalid email or password');
    }
  },
  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  },
  register: async (name: string, email: string, password: string): Promise<LoginResponse> => {
    try {
      const res = await apiClient.post<LoginResponse>('/auth/register', { name, email, password });
      return res.data;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (mockAccounts[email]) {
        throw new Error('An account with this email already exists');
      }

      const newUser: AuthUser = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        role: ROLES.VISITOR,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`,
      };

      mockAccounts[email] = {
        password,
        user: newUser,
      };

      return {
        user: newUser,
        token: `mock-jwt-token-visitor-${Date.now()}`,
      };
    }
  },
};
