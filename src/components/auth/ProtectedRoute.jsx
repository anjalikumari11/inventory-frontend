import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/authContextValue'

function ProtectedRoute({ children }) {
  const { status }=useAuth();const location=useLocation()
  if(status==='loading')return <div className="auth-loading" role="status"><i/><span>Checking secure session…</span></div>
  if(status!=='authenticated')return <Navigate to="/login" replace state={{from:location}}/>
  return children
}

export default ProtectedRoute
