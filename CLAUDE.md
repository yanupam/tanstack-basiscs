# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A React + TypeScript + Vite playground for learning TanStack Query (React Query) alongside React Router, using the JSONPlaceholder `/todos` API as a live data source.

## Commands

```bash
npm install
npm run dev           # start dev server
npm run build          # type-check (tsc -b) + production build (vite build)
npm run lint            # eslint
npm run preview         # preview production build
npm run format           # prettier --write .
npm run format:check      # prettier --check .
```

There is no test suite/framework configured in this repo.

## Architecture

- **Routing** (`src/routes/index.tsx`): a single `createBrowserRouter` tree wraps every route in `MainLayout` (`src/layouts/`, Header/Footer + `Outlet`).
- **Pages** (`src/pages/`): each route's page lives in its own folder (e.g. `pages/Home/`) containing the component, an optional co-located `*.module.scss`, and an `index.ts` barrel (`export { default } from './Home'`) so it can be imported as `pages/Home` without callers knowing the internal filename. Follow this folder-per-page pattern for any new page.
- **API layer** (`src/services/`):
  - `BaseApiService` is a thin axios wrapper: creates an `AxiosInstance` for a given `baseURL` and attaches a `Bearer` token from `localStorage` via a request interceptor.
  - Each resource gets its own subfolder (see `services/todos/`) with `api.ts` (a service class extending `BaseApiService`, exporting a singleton instance), `types.ts`, `hooks.ts` (React Query hooks), and an `index.ts` barrel re-exporting all three (`export * from './api'` etc). Follow this same shape for new API resources.
  - React Query hooks pattern (see `services/todos/hooks.ts`): read hooks (`useTodo`, `useTodos`) just wrap `useQuery`; mutation hooks (`useUpdateTodo`) update the query cache directly via `setQueryData` in `onSuccess` instead of invalidating/refetching.
- **QueryClient**: configured once in `App.tsx` — 5 minute `staleTime`, single retry, `refetchOnWindowFocus: false`, `refetchOnReconnect: true`.
- **React Compiler** is enabled via `babel-plugin-react-compiler`, wired into the Rolldown/Vite build through `@rolldown/plugin-babel` in `vite.config.ts` — avoid manual `useMemo`/`useCallback` micro-optimizations that fight the compiler.
