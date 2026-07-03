import { useQuery } from '@tanstack/react-query';
import { servicesApi } from '../services/endpoints/services';

export const servicesKeys = {
  all: ['services'] as const,
  bySlug: (slug: string) => ['services', slug] as const,
  byCategory: (category: string) => ['services', 'category', category] as const,
};

export function useServices() {
  return useQuery({ queryKey: servicesKeys.all, queryFn: servicesApi.getAll });
}

export function useServiceBySlug(slug: string) {
  return useQuery({ queryKey: servicesKeys.bySlug(slug), queryFn: () => servicesApi.getBySlug(slug), enabled: !!slug });
}
