import apiClient from '../api/axios';
import type { Service } from '../../types';
import { services as mockServices } from '../mock/data';

export const servicesApi = {
  getAll: async (): Promise<Service[]> => {
    try {
      const response = await apiClient.get<Service[]>('/services');
      return response.data;
    } catch {
      return mockServices;
    }
  },

  getBySlug: async (slug: string): Promise<Service | null> => {
    try {
      const response = await apiClient.get<Service>(`/services/${slug}`);
      return response.data;
    } catch {
      return mockServices.find((s) => s.slug === slug) ?? null;
    }
  },

  getByCategory: async (category: string): Promise<Service[]> => {
    try {
      const response = await apiClient.get<Service[]>('/services', { params: { category } });
      return response.data;
    } catch {
      return mockServices.filter((s) => s.category === category);
    }
  },
};
