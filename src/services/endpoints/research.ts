import apiClient from '../api/axios';
import type { Research } from '../../types';
import { contentStore, type CreateResearchInput } from '../mock/contentStore';

export type { CreateResearchInput };

export const researchApi = {
  getAll: async (params?: { category?: string; search?: string; tags?: string[] }): Promise<Research[]> => {
    try {
      const response = await apiClient.get<Research[]>('/research', { params });
      return response.data;
    } catch {
      let result = contentStore.getResearch();
      if (params?.category) result = result.filter((r) => r.category === params.category);
      if (params?.search) {
        const q = params.search.toLowerCase();
        result = result.filter((r) => r.title.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q));
      }
      return result;
    }
  },

  getBySlug: async (slug: string): Promise<Research | null> => {
    try {
      const response = await apiClient.get<Research>(`/research/${slug}`);
      return response.data;
    } catch {
      return contentStore.getResearch().find((r) => r.slug === slug) ?? null;
    }
  },

  create: (input: CreateResearchInput) => contentStore.createResearch(input),
  update: (id: string, input: Partial<CreateResearchInput>) => contentStore.updateResearch(id, input),
  delete: (id: string) => contentStore.deleteResearch(id),
};
