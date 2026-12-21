
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/authContextValue'

function ProtectedRoute({ children }) {
  const { status, refreshSession } = useAuth()
  const location = useLocation()

  // Wait until authentication is verified
  if (status === 'loading') {
    return (
      <div className="auth-loading" role="status">
        <i />
        <span>Checking secure session…</span>
      </div>
    )
  }

  // Handle temporary server or network errors
  if (status === 'error') {
    return (
      <div className="auth-loading" role="alert">
        <span>Unable to verify your session.</span>

        <p>Please check your server connection.</p>

        <button
          type="button"
          onClick={refreshSession}
        >
          Retry
        </button>
      </div>
    )
  }

  // Redirect only if authentication is unsuccessful
  if (status !== 'authenticated') {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  return children
}

export default ProtectedRoute
