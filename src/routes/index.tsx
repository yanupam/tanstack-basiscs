import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import FetchOld from '../pages/FetchOld'
import FetchRq from '../pages/FetchRq'
import TodoDetail from '../pages/TodoDetail'
import Otp from '../pages/Otp'
import Stopwatch from '../pages/Stopwatch'
import Timer from '../pages/Timer'
import Broadcast from '../pages/Broadcast'
import BroadcastWorker from '../pages/BroadcastWorker'
import Editors from '../pages/Editors'
import EditorReturn from '../pages/EditorReturn'
import MockEditor from '../pages/MockEditor'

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
        element: <Otp />,
      },
      {
        path: '/stopwatch',
        element: <Stopwatch />,
      },
      {
        path: '/timer',
        element: <Timer />,
      },
      {
        path: '/broadcast',
        element: <Broadcast />,
      },
      {
        path: '/broadcast/worker',
        element: <BroadcastWorker />,
      },
      {
        path: '/editors',
        element: <Editors />,
      },
      {
        path: '/editors/return',
        element: <EditorReturn />,
      },
      {
        path: '/mock-editor/:editorId',
        element: <MockEditor />,
      },
    ],
  },
])
