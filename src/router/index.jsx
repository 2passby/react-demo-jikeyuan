import { createBrowserRouter } from 'react-router-dom'
import Login from '@/pages/Login/index.jsx'
import Layout from '@/pages/Layout/index.jsx'
import AuthRoute from '@/components/AuthRoute'
import Publish from '@/pages/Publish'
import Article from '@/pages/Article'
import Home from '@/pages/Home'
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AuthRoute>
        <Layout />
      </AuthRoute>
    ),
    children: [
      {
        path: 'article',
        element: <Article />,
      },
      {
        path: 'publish',
        element: <Publish />,
      },
      {
        path: 'home',
        element: <Home />,
      },
    ],
  },
  {
    path: '/login',
    element: <Login />,
  },
])

export default router
