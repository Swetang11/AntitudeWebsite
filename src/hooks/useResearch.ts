import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { researchApi, type CreateResearchInput } from '../services/endpoints/research';

export const researchKeys = {
  all: ['research'] as const,
  filtered: (params: object) => ['research', params] as const,
  bySlug: (slug: string) => ['research', slug] as const,
};

export function useResearch(params?: { category?: string; search?: string }) {
  return useQuery({ queryKey: researchKeys.filtered(params ?? {}), queryFn: () => researchApi.getAll(params) });
}

export function useResearchBySlug(slug: string) {
  return useQuery({ queryKey: researchKeys.bySlug(slug), queryFn: () => researchApi.getBySlug(slug), enabled: !!slug });
}

export function useCreateResearch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateResearchInput) => researchApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: researchKeys.all }),
  });
}

export function useUpdateResearch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreateResearchInput> }) => researchApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: researchKeys.all }),
  });
}

export function useDeleteResearch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => researchApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: researchKeys.all }),
  });
}
