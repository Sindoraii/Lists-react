import {createBrowserRouter} from 'react-router-dom'
import Layout from './components/common/Layout/Layout'
import {RootPage} from "./pages/RootPage";
import {NotFoundPage} from "./pages/NotFoundPage/NotFoundPage";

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
        element: <h2>Virtual List</h2>,
      },
    ],
  },
  {
    element: <Layout />,
    children: [
      {
        path: '/pagination',
        element: <h2>Pagination</h2>,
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
