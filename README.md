# TanStack Playground

A small React + TypeScript + Vite project for learning TanStack Query (React Query) alongside React Router, using the [JSONPlaceholder](https://jsonplaceholder.typicode.com) `/todos` API as a live data source.

## What's implemented

- **Routing** with `react-router-dom`, using a shared `MainLayout` (Header/Footer + `Outlet`) and nested routes:
  - `/` — Home
  - `/fetchold` — placeholder page reserved for a manual `fetch`/`useEffect` comparison (not yet implemented)
  - `/fetchrq` — paginated todos list, fetched via React Query
  - `/fetchrq/:id` — todo detail page with an update mutation
- **API layer** (`src/services/`):
  - `BaseApiService` — a thin axios wrapper that creates an `AxiosInstance` and attaches a `Bearer` token from `localStorage` via a request interceptor.
  - `services/todos/api.ts` — `TodoApiService` extends `BaseApiService`, pointed at `jsonplaceholder.typicode.com`, with `getTodo`, `getTodos` (paginated via `_page`/`_limit`, reading `x-total-count` for the total), and `updateTodo` (PATCH).
- **React Query integration** (`src/services/todos/hooks.ts`):
  - `useTodo(id)` — fetch a single todo
  - `useTodos(page, limit)` — fetch a paginated page of todos
  - `useUpdateTodo()` — mutation that updates the query cache (`setQueryData`) on success instead of refetching
  - `QueryClient` configured in `App.tsx` with a 5-minute `staleTime`, single retry, `refetchOnWindowFocus: false`, `refetchOnReconnect: true`
- **Todos list page** (`FetchRq.tsx`) — renders todo titles as links, with Prev/Next pagination driven by local `page` state and the `total` count from the API.
- **Todo detail page** (`TodoDetail.tsx`) — shows id/title/completed status, a "Toggle Complete" button wired to `useUpdateTodo`, and a "Back" button using `useNavigate(-1)`.

## Stack

- React 19 + React Compiler (enabled via `babel-plugin-react-compiler`)
- Vite 8 (Rolldown)
- TypeScript
- TanStack React Query v5
- React Router v7
- Axios

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build     # type-check + production build
npm run lint      # eslint
npm run preview   # preview production build
```

## Next steps

- Implement `FetchOld` with a manual `fetch`/`useEffect` version of the todos list, to compare against the React Query version.
