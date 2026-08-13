import { useNavigate, useParams } from "react-router-dom";
import { useTodo, useUpdateTodo } from "../services/todos";


const TodoDetail = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useTodo(Number(id));
  const { mutate: updateTodo, isPending } = useUpdateTodo();
  const navigate = useNavigate();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.</p>;

  return (
    <div>
      <h2>Todo Detail</h2>
      <p>Id: {data?.id}</p>
      <p>Title: {data?.title}</p>
      <p>Completed: {data?.completed ? "Yes" : "No"}</p>
      <button
        disabled={isPending}
        onClick={() =>
          data && updateTodo({ id: data.id, updates: { completed: !data.completed } })
        }
      >
        Toggle Complete
      </button>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
};

export default TodoDetail;
