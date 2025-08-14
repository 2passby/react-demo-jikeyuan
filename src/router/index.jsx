import { createBrowserRouter } from 'react-router-dom'
import Login from '@/pages/Login/index.jsx'
import Layout from '@/pages/Layout/index.jsx'
import AuthRoute from '@/components/AuthRoute'
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AuthRoute>
        <Layout />
      </AuthRoute>
    ),
  },
  {
    path: '/login',
    element: <Login />,
  },
])

export default router
