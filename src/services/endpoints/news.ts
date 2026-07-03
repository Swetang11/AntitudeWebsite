import apiClient from '../api/axios';
import type { News } from '../../types';
import { contentStore, type CreateNewsInput } from '../mock/contentStore';

export type { CreateNewsInput };

export const newsApi = {
  getAll: async (params?: { category?: string; search?: string; featured?: boolean }): Promise<News[]> => {
    try {
      const response = await apiClient.get<News[]>('/news', { params });
      return response.data;
    } catch {
      let result = contentStore.getNews();
      if (params?.category) result = result.filter((n) => n.category === params.category);
      if (params?.featured !== undefined) result = result.filter((n) => n.featured === params.featured);
      if (params?.search) {
        const q = params.search.toLowerCase();
        result = result.filter((n) => n.title.toLowerCase().includes(q));
      }
      return result;
    }
  },

  getBySlug: async (slug: string): Promise<News | null> => {
    try {
      const response = await apiClient.get<News>(`/news/${slug}`);
      return response.data;
    } catch {
      return contentStore.getNews().find((n) => n.slug === slug) ?? null;
    }
  },

  create: (input: CreateNewsInput) => contentStore.createNews(input),
  update: (id: string, input: Partial<CreateNewsInput>) => contentStore.updateNews(id, input),
  delete: (id: string) => contentStore.deleteNews(id),
};
