import { BaseApiService } from "../BaseApiService";
import type { Todo, TodosPage } from "./types";

class TodoApiService extends BaseApiService {
  constructor() {
    super("https://jsonplaceholder.typicode.com");
  }

  getTodo = async (id: number): Promise<Todo> => {
    const { data } = await this.client.get<Todo>(`/todos/${id}`);
    return data;
  };

  getTodos = async (page: number, limit: number): Promise<TodosPage> => {
    const { data, headers } = await this.client.get<Todo[]>("/todos", {
      params: { _page: page, _limit: limit },
    });
    return { todos: data, total: Number(headers["x-total-count"]) };
  };

  updateTodo = async (id: number, updates: Partial<Todo>): Promise<Todo> => {
    const { data } = await this.client.patch<Todo>(`/todos/${id}`, updates);
    return data;
  };
}

export const todoApiService = new TodoApiService();
