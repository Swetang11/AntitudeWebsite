import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { blogsApi, type CreateBlogInput } from '../services/endpoints/blogs';

export const blogsKeys = {
  all: ['blogs'] as const,
  filtered: (params: object) => ['blogs', params] as const,
  bySlug: (slug: string) => ['blogs', slug] as const,
  categories: ['blogs', 'categories'] as const,
};

export function useBlogs(params?: { category?: string; search?: string }) {
  return useQuery({ queryKey: blogsKeys.filtered(params ?? {}), queryFn: () => blogsApi.getAll(params) });
}

export function useBlogBySlug(slug: string) {
  return useQuery({ queryKey: blogsKeys.bySlug(slug), queryFn: () => blogsApi.getBySlug(slug), enabled: !!slug });
}

export function useBlogCategories() {
  return useQuery({ queryKey: blogsKeys.categories, queryFn: blogsApi.getCategories });
}

export function useCreateBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateBlogInput) => blogsApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogsKeys.all });
      queryClient.invalidateQueries({ queryKey: blogsKeys.categories });
    },
  });
}

export function useUpdateBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreateBlogInput> }) => blogsApi.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogsKeys.all });
      queryClient.invalidateQueries({ queryKey: blogsKeys.categories });
    },
  });
}

export function useDeleteBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => blogsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogsKeys.all });
      queryClient.invalidateQueries({ queryKey: blogsKeys.categories });
    },
  });
}
