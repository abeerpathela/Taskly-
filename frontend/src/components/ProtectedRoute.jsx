
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) return <div style={{ padding: '2rem' }}><Skeleton count={5} /></div>
  return user ? children : <Navigate to="/login" />
}

export default ProtectedRoute
