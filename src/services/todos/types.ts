export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export type TodosPage = {
  todos: Todo[];
  total: number;
};
