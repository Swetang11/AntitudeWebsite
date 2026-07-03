import apiClient from '../api/axios';
import type { Blog } from '../../types';
import { contentStore, type CreateBlogInput } from '../mock/contentStore';

export type { CreateBlogInput };

export const blogsApi = {
  getAll: async (params?: { category?: string; search?: string; page?: number; limit?: number }): Promise<Blog[]> => {
    try {
      const response = await apiClient.get<Blog[]>('/blogs', { params });
      return response.data;
    } catch {
      let result = contentStore.getBlogs();
      if (params?.category) result = result.filter((b) => b.category === params.category);
      if (params?.search) {
        const q = params.search.toLowerCase();
        result = result.filter((b) => b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q));
      }
      return result;
    }
  },

  getBySlug: async (slug: string): Promise<Blog | null> => {
    try {
      const response = await apiClient.get<Blog>(`/blogs/${slug}`);
      return response.data;
    } catch {
      return contentStore.getBlogs().find((b) => b.slug === slug) ?? null;
    }
  },

  getCategories: async (): Promise<string[]> => {
    const all = await blogsApi.getAll();
    return [...new Set(all.map((b) => b.category))];
  },

  create: (input: CreateBlogInput) => contentStore.createBlog(input),
  update: (id: string, input: Partial<CreateBlogInput>) => contentStore.updateBlog(id, input),
  delete: (id: string) => contentStore.deleteBlog(id),
};
