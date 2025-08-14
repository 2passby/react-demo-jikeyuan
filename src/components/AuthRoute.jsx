import useUserinfoStore from '@/store/user.js'
import { Navigate } from 'react-router-dom'

const AuthRoute = ({ children }) => {
  const { token } = useUserinfoStore()
  if (!token) {
    return <Navigate to='/login' replace />
  }
  return <>{children}</>
}

export default AuthRoute
