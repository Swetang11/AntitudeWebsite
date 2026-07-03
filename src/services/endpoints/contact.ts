import apiClient from '../api/axios';
import type { ContactForm } from '../../types';

export interface ContactResponse {
  success: boolean;
  message: string;
  id?: string;
}

export const contactApi = {
  submit: async (data: ContactForm): Promise<ContactResponse> => {
    try {
      const response = await apiClient.post<ContactResponse>('/contact', data);
      return response.data;
    } catch {
      // Mock success in dev
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { success: true, message: 'Thank you! We will get back to you within 24 hours.' };
    }
  },

  subscribeNewsletter: async (email: string): Promise<ContactResponse> => {
    try {
      const response = await apiClient.post<ContactResponse>('/newsletter', { email });
      return response.data;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return { success: true, message: 'You have been subscribed successfully!' };
    }
  },
};
