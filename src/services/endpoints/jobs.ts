import apiClient from '../api/axios';
import type { Job } from '../../types';
import { contentStore, type CreateJobInput } from '../mock/contentStore';

export type { CreateJobInput };

export const jobsApi = {
  getAll: async (params?: { department?: string; location?: string; type?: string; search?: string }): Promise<Job[]> => {
    try {
      const response = await apiClient.get<Job[]>('/jobs', { params });
      return response.data;
    } catch {
      let result = contentStore.getJobs();
      if (params?.department) result = result.filter((j) => j.department === params.department);
      if (params?.type) result = result.filter((j) => j.type === params.type);
      if (params?.search) {
        const q = params.search.toLowerCase();
        result = result.filter((j) => j.title.toLowerCase().includes(q) || j.department.toLowerCase().includes(q));
      }
      return result;
    }
  },

  getBySlug: async (slug: string): Promise<Job | null> => {
    try {
      const response = await apiClient.get<Job>(`/jobs/${slug}`);
      return response.data;
    } catch {
      return contentStore.getJobs().find((j) => j.slug === slug) ?? null;
    }
  },

  create: (input: CreateJobInput) => contentStore.createJob(input),
  update: (id: string, input: Partial<CreateJobInput>) => contentStore.updateJob(id, input),
  delete: (id: string) => contentStore.deleteJob(id),
};
