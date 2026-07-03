import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { jobsApi, type CreateJobInput } from '../services/endpoints/jobs';

export const jobsKeys = {
  all: ['jobs'] as const,
  filtered: (params: object) => ['jobs', params] as const,
  bySlug: (slug: string) => ['jobs', slug] as const,
  departments: ['jobs', 'departments'] as const,
};

export function useJobs(params?: { department?: string; location?: string; type?: string; search?: string }) {
  return useQuery({ queryKey: jobsKeys.filtered(params ?? {}), queryFn: () => jobsApi.getAll(params) });
}

export function useJobBySlug(slug: string) {
  return useQuery({ queryKey: jobsKeys.bySlug(slug), queryFn: () => jobsApi.getBySlug(slug), enabled: !!slug });
}

export function useJobDepartments() {
  return useQuery({ queryKey: jobsKeys.departments, queryFn: jobsApi.getDepartments });
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateJobInput) => jobsApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.all });
      queryClient.invalidateQueries({ queryKey: jobsKeys.departments });
    },
  });
}

export function useUpdateJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreateJobInput> }) => jobsApi.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.all });
      queryClient.invalidateQueries({ queryKey: jobsKeys.departments });
    },
  });
}

export function useDeleteJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => jobsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.all });
      queryClient.invalidateQueries({ queryKey: jobsKeys.departments });
    },
  });
}
