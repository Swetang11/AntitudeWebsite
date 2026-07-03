import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { newsApi, type CreateNewsInput } from '../services/endpoints/news';

export const newsKeys = {
  all: ['news'] as const,
  filtered: (params: object) => ['news', params] as const,
  bySlug: (slug: string) => ['news', slug] as const,
};

export function useNews(params?: { category?: string; search?: string; featured?: boolean }) {
  return useQuery({ queryKey: newsKeys.filtered(params ?? {}), queryFn: () => newsApi.getAll(params) });
}

export function useNewsBySlug(slug: string) {
  return useQuery({ queryKey: newsKeys.bySlug(slug), queryFn: () => newsApi.getBySlug(slug), enabled: !!slug });
}

export function useCreateNews() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateNewsInput) => newsApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: newsKeys.all }),
  });
}

export function useUpdateNews() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreateNewsInput> }) => newsApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: newsKeys.all }),
  });
}

export function useDeleteNews() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => newsApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: newsKeys.all }),
  });
}
