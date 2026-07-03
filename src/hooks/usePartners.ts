import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { partnersApi, type CreatePartnerInput } from '../services/endpoints/partners';

export const partnersKeys = {
  all: ['partners'] as const,
  filtered: (params: object) => ['partners', params] as const,
};

export function usePartners(params?: { type?: string; status?: string; search?: string }) {
  return useQuery({ queryKey: partnersKeys.filtered(params ?? {}), queryFn: () => partnersApi.getAll(params) });
}

export function useCreatePartner() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreatePartnerInput) => partnersApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: partnersKeys.all });
    },
  });
}

export function useUpdatePartner() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreatePartnerInput> }) => partnersApi.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: partnersKeys.all });
    },
  });
}

export function useDeletePartner() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => partnersApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: partnersKeys.all });
    },
  });
}
