import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { learnItemsApi, type CreateLearnItemInput } from '../services/endpoints/learnItems';

export const learnKeys = {
  all: ['learn'] as const,
  filtered: (params: object) => ['learn', params] as const,
  bySlug: (slug: string) => ['learn', slug] as const,
  categories: ['learn', 'categories'] as const,
};

export function useLearnItems(params?: { category?: string; type?: string; search?: string }) {
  return useQuery({ queryKey: learnKeys.filtered(params ?? {}), queryFn: () => learnItemsApi.getAll(params) });
}

export function useLearnItemBySlug(slug: string) {
  return useQuery({ queryKey: learnKeys.bySlug(slug), queryFn: () => learnItemsApi.getBySlug(slug), enabled: !!slug });
}

export function useLearnCategories() {
  return useQuery({ queryKey: learnKeys.categories, queryFn: learnItemsApi.getCategories });
}

export function useCreateLearnItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateLearnItemInput) => learnItemsApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: learnKeys.all });
      queryClient.invalidateQueries({ queryKey: learnKeys.categories });
    },
  });
}

export function useUpdateLearnItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreateLearnItemInput> }) => learnItemsApi.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: learnKeys.all });
      queryClient.invalidateQueries({ queryKey: learnKeys.categories });
    },
  });
}

export function useDeleteLearnItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => learnItemsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: learnKeys.all });
      queryClient.invalidateQueries({ queryKey: learnKeys.categories });
    },
  });
}
