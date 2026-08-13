import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import FetchOld from "./pages/FetchOld";
import FetchRq from "./pages/FetchRq";
import TodoDetail from "./pages/TodoDetail";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children:[
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/fetchold",
        element: <FetchOld />
      },{
        path: "/fetchrq",
        element: <FetchRq />
      },{
        path: "/fetchrq/:id",
        element: <TodoDetail />
      }
    ]
  }
]);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1, // retry failed requests once
      refetchOnWindowFocus: false, // do not refetch on window focus
      refetchOnReconnect: true, // refetch on reconnect
    },
    mutations: {
      retry: false, // retry failed mutations once
    }
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
export default App;