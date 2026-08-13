import { useState } from "react";
import { Link } from "react-router-dom";
import { useTodos } from "../services/todos";

const LIMIT = 10;

const FetchRq = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useTodos(page, LIMIT);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.</p>;

  const totalPages = Math.ceil((data?.total ?? 0) / LIMIT);

  return (
    <div>
      <h2>Fetch (React Query)</h2>
      <ul>
        {data?.todos.map((todo) => (
          <li key={todo.id}>
            <Link to={`/fetchrq/${todo.id}`}>{todo.title}</Link>
          </li>
        ))}
      </ul>
      <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
        Prev
      </button>
      <span>
        {" "}
        Page {page} of {totalPages}{" "}
      </span>
      <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
        Next
      </button>
    </div>
  );
};

export default FetchRq;
