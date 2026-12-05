import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout'
import RootPage from './pages/RootPage'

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
])
