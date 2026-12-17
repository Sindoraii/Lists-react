import {createBrowserRouter} from 'react-router-dom'
import Layout from './components/common/Layout/Layout'
import {RootPage} from "./pages/RootPage";
import {NotFoundPage} from "./pages/NotFoundPage";
import {PaginationTaskListPage} from "./pages/PaginationTaskListPage";
import {VirtualizedTaskListPage} from "./pages/VirtualizedTaskListPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <RootPage />,
      },
    ],
  },
  {
    element: <Layout />,
    children: [
      {
        path: '/virtualization',
        element: <h2>Virtualization list page</h2>,
      },
    ],
  },
  {
    element: <Layout />,
    children: [
      {
        path: '/pagination',
        element: <PaginationTaskListPage/>,
      },
    ],
  },
  {
    element: <Layout />,
    children: [
      {
        path: '/virtualized',
        element: <VirtualizedTaskListPage/>,
      },
    ],
  },
  {
    element: <Layout />,
    children: [
      {
        path: '*',
        element: <NotFoundPage/>,
      },
    ],
  },
])
