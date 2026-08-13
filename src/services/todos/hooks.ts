import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { todoApiService } from "./api";
import type { Todo } from "./types";

export const useTodo = (id: number) =>
  useQuery({
    queryKey: ["todo", id],
    queryFn: () => todoApiService.getTodo(id),
  });

export const useTodos = (page: number, limit: number) =>
  useQuery({
    queryKey: ["todos", page, limit],
    queryFn: () => todoApiService.getTodos(page, limit),
  });

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: number; updates: Partial<Todo> }) =>
      todoApiService.updateTodo(id, updates),
    onSuccess: (data) => {
      queryClient.setQueryData(["todo", data.id], data);
    },
  });
};
