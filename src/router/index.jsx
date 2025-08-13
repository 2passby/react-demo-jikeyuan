import { createBrowserRouter } from 'react-router-dom'
import Login from '@/pages/Login/index.jsx'
import Layout from '@/pages/Layout/index.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
  },
  {
    path: '/login',
    element: <Login />,
  },
])

export default router
