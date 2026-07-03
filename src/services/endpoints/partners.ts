import apiClient from '../api/axios';
import type { Partner } from '../../types';
import { contentStore, type CreatePartnerInput } from '../mock/contentStore';

export type { CreatePartnerInput };

export const partnersApi = {
  getAll: async (params?: { type?: string; status?: string; search?: string }): Promise<Partner[]> => {
    try {
      const response = await apiClient.get<Partner[]>('/partners', { params });
      return response.data;
    } catch {
      let result = contentStore.getPartners();
      if (params?.type) result = result.filter((p) => p.partnershipType === params.type);
      if (params?.status) result = result.filter((p) => p.status === params.status);
      if (params?.search) {
        const q = params.search.toLowerCase();
        result = result.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
      }
      return result;
    }
  },

  create: (input: CreatePartnerInput) => contentStore.createPartner(input),
  update: (id: string, input: Partial<CreatePartnerInput>) => contentStore.updatePartner(id, input),
  delete: (id: string) => contentStore.deletePartner(id),
};
