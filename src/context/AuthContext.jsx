
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { authApi } from '../api/auth.api'

import {
  clearAuthSession,
  getAccessToken,
  getRefreshToken,
  getSessionAdmin,
} from '../lib/authSession'

import { AuthContext } from './authContextValue'

export function AuthProvider({ children }) {

  const [admin, setAdmin] = useState(
    () => getSessionAdmin()
  )

  const [status, setStatus] = useState('loading')

  // Restore authentication after browser refresh
  const loadSession = useCallback(async () => {
    setStatus('loading')

    try {
      const accessToken = getAccessToken()
      const refreshToken = getRefreshToken()

      if (!accessToken && !refreshToken) {
        setAdmin(null)
        setStatus('unauthenticated')
        return
      }

      if (!accessToken && refreshToken) {
        await authApi.refresh()
      }

      // Verify the authenticated admin
      const currentAdmin = await authApi.me()

      setAdmin(currentAdmin)
      setStatus('authenticated')

    } catch (error) {
      const statusCode = error.response?.status

      console.error(
        'Session restoration failed:',
        statusCode,
        error.message
      )

      if (
        statusCode === 401 ||
        statusCode === 403 ||
        (!getAccessToken() && !getRefreshToken())
      ) {
        clearAuthSession()
        setAdmin(null)
        setStatus('unauthenticated')
      } else {
        // Keep saved tokens on temporary failures.
        setStatus('error')
      }
    }
  }, [])

  // Authentication event listeners
  useEffect(() => {

    const onUnauthorized = () => {
      setAdmin(null)
      setStatus('unauthenticated')
    }

    const onSession = (event) => {
      const currentAdmin = event.detail?.admin

      setAdmin(currentAdmin || null)

      if (!getAccessToken() && !getRefreshToken()) {
        setStatus('unauthenticated')
      }
    }

    window.addEventListener(
      'ayudravya:unauthorized',
      onUnauthorized
    )

    window.addEventListener(
      'ayudravya:session',
      onSession
    )

    return () => {
      window.removeEventListener(
        'ayudravya:unauthorized',
        onUnauthorized
      )

      window.removeEventListener(
        'ayudravya:session',
        onSession
      )
    }

  }, [])

  // Initialize session
  useEffect(() => {
    const timeout = window.setTimeout(
      loadSession,
      0
    )

    return () => window.clearTimeout(timeout)

  }, [loadSession])

  // Login
  const login = useCallback(async (credentials) => {

    const data = await authApi.login(credentials)

    setAdmin(data.admin)
    setStatus('authenticated')

    return data

  }, [])

  // Logout
  const logout = useCallback(async () => {

    try {
      await authApi.logout()
    } finally {
      setAdmin(null)
      setStatus('unauthenticated')
    }

  }, [])

  const value = useMemo(() => ({
    admin,
    status,
    login,
    logout,
    refreshSession: loadSession,
  }), [
    admin,
    status,
    login,
    logout,
    loadSession,
  ])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
