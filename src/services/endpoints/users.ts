import type { AuthUser } from '../../store/authStore';
import type { UserRole } from '../../constants/siteConfig';
import { ROLES } from '../../constants/siteConfig';

export interface ManagedUser extends AuthUser {
  status: 'active' | 'inactive';
  lastLogin?: string;
}

const mockUsers: ManagedUser[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@antitude.com',
    role: ROLES.ADMINISTRATOR,
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
    status: 'active',
    lastLogin: '2026-06-29T08:30:00Z',
  },
  {
    id: '2',
    name: 'Content Manager',
    email: 'content@antitude.com',
    role: ROLES.CONTENT_MANAGER,
    avatar: 'https://ui-avatars.com/api/?name=Content+Manager&background=7c3aed&color=fff',
    status: 'active',
    lastLogin: '2026-06-28T14:15:00Z',
  },
  {
    id: '3',
    name: 'Marketing Manager',
    email: 'marketing@antitude.com',
    role: ROLES.MARKETING_MANAGER,
    avatar: 'https://ui-avatars.com/api/?name=Marketing+Manager&background=ea580c&color=fff',
    status: 'active',
    lastLogin: '2026-06-27T11:00:00Z',
  },
  {
    id: '4',
    name: 'Normal User',
    email: 'user@antitude.com',
    role: ROLES.VISITOR,
    avatar: 'https://ui-avatars.com/api/?name=Normal+User&background=22c55e&color=fff',
    status: 'active',
    lastLogin: '2026-06-25T09:45:00Z',
  },
];

let usersStore = [...mockUsers];

export const usersApi = {
  getAll: async (): Promise<ManagedUser[]> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [...usersStore];
  },

  updateRole: async (userId: string, role: UserRole): Promise<ManagedUser> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = usersStore.findIndex((u) => u.id === userId);
    if (index === -1) throw new Error('User not found');
    usersStore[index] = { ...usersStore[index], role };
    return usersStore[index];
  },

  updateStatus: async (userId: string, status: 'active' | 'inactive'): Promise<ManagedUser> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = usersStore.findIndex((u) => u.id === userId);
    if (index === -1) throw new Error('User not found');
    usersStore[index] = { ...usersStore[index], status };
    return usersStore[index];
  },

  createUser: async (data: { name: string; email: string; role: UserRole }): Promise<ManagedUser> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const newUser: ManagedUser = {
      id: Math.random().toString(36).substring(2, 9),
      name: data.name,
      email: data.email,
      role: data.role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=random&color=fff`,
      status: 'active',
      lastLogin: new Date().toISOString(),
    };
    usersStore.push(newUser);
    return newUser;
  },
};
