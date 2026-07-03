import apiClient from '../api/axios';
import type { LearnItem } from '../../types';
import { contentStore, type CreateLearnItemInput } from '../mock/contentStore';

export type { CreateLearnItemInput };

export const learnItemsApi = {
  getAll: async (params?: { category?: string; type?: string; search?: string }): Promise<LearnItem[]> => {
    try {
      const response = await apiClient.get<LearnItem[]>('/learn', { params });
      return response.data;
    } catch {
      let result = contentStore.getLearnItems();
      if (params?.category) result = result.filter((i) => i.category === params.category);
      if (params?.type) result = result.filter((i) => i.type === params.type);
      if (params?.search) {
        const q = params.search.toLowerCase();
        result = result.filter((i) => i.title.toLowerCase().includes(q) || i.excerpt.toLowerCase().includes(q));
      }
      return result;
    }
  },

  getBySlug: async (slug: string): Promise<LearnItem | null> => {
    try {
      const response = await apiClient.get<LearnItem>(`/learn/${slug}`);
      return response.data;
    } catch {
      return contentStore.getLearnItems().find((i) => i.slug === slug) ?? null;
    }
  },

  getCategories: async (): Promise<string[]> => {
    const all = await learnItemsApi.getAll();
    return [...new Set(all.map((i) => i.category))];
  },

  create: (input: CreateLearnItemInput) => contentStore.createLearnItem(input),
  update: (id: string, input: Partial<CreateLearnItemInput>) => contentStore.updateLearnItem(id, input),
  delete: (id: string) => contentStore.deleteLearnItem(id),
};
