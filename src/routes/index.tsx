import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import FetchOld from '../pages/FetchOld'
import FetchRq from '../pages/FetchRq'
import TodoDetail from '../pages/TodoDetail'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/fetchold',
        element: <FetchOld />,
      },
      {
        path: '/fetchrq',
        element: <FetchRq />,
      },
      {
        path: '/fetchrq/:id',
        element: <TodoDetail />,
      },
      {
        path: '/otp',
      },
    ],
  },
])
