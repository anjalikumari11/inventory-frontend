
import axios from 'axios'

import {
  clearAuthSession,
  getAccessToken,
  getRefreshToken,
  setAuthSession,
} from './authSession'

export const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  'http://192.168.1.16:4317'

export const isApiConfigured = Boolean(apiBaseUrl)

const withCredentials =
  import.meta.env.VITE_API_WITH_CREDENTIALS === 'true'

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials,
  timeout: 15_000,

  xsrfCookieName:
    import.meta.env.VITE_CSRF_COOKIE_NAME ||
    'XSRF-TOKEN',

  xsrfHeaderName:
    import.meta.env.VITE_CSRF_HEADER_NAME ||
    'X-XSRF-TOKEN',
})

const refreshClient = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15_000,
  withCredentials,
})

let refreshPromise = null

// Automatic token renewal
export function refreshAuthSession() {
  if (refreshPromise) {
    return refreshPromise
  }

  const refreshToken = getRefreshToken()

  if (!refreshToken) {
    return Promise.reject(
      new Error('Refresh token not found')
    )
  }

  refreshPromise = refreshClient
    .post('/api/auth/refresh', {
      refreshToken,
    })
    .then(({ data }) => {
      // Prevent an old refresh request from
      // restoring a session after logout.
      if (getRefreshToken() !== refreshToken) {
        throw new Error('Authentication session changed')
      }

      setAuthSession(data)

      return data
    })
    .catch((error) => {
      const status = error.response?.status

      if (
        (status === 401 || status === 403) &&
        getRefreshToken() === refreshToken
      ) {
        clearAuthSession()

        window.dispatchEvent(
          new Event('ayudravya:unauthorized')
        )
      }

      throw error
    })
    .finally(() => {
      refreshPromise = null
    })

  return refreshPromise
}

// Request interceptor
apiClient.interceptors.request.use((config) => {
  const token = getAccessToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const original = error.config || {}
    const status = error.response?.status

    const isAuthRequest = [
      '/api/auth/login',
      '/api/auth/refresh',
      '/api/auth/logout',
    ].some((path) => original.url?.includes(path))

    const method = original.method?.toLowerCase()

    const canRetry = [
      'get',
      'head',
      'options',
    ].includes(method)

    if (
      status === 401 &&
      !original._retry &&
      !isAuthRequest &&
      getRefreshToken()
    ) {
      original._retry = true

      try {
        const latestToken = getAccessToken()

        const sentToken =
          original.headers?.Authorization

        let token = latestToken

        // Avoid unnecessary duplicate token renewal.
        if (
          !latestToken ||
          sentToken === `Bearer ${latestToken}`
        ) {
          const session = await refreshAuthSession()
          token = session.accessToken
        }

        if (canRetry) {
          original.headers = {
            ...original.headers,
            Authorization: `Bearer ${token}`,
          }

          return apiClient(original)
        }

        // Do not automatically repeat order booking,
        // payment or other mutation requests.
        error.userMessage =
          'Session renewed. Verify the operation before retrying.'

        return Promise.reject(error)

      } catch (refreshError) {
        console.error(
          'Session renewal failed:',
          refreshError.response?.status,
          refreshError.message
        )

        return Promise.reject(refreshError)
      }
    }

    const body = error.response?.data

    error.userMessage =
      typeof body?.error === 'string'
        ? body.error
        : body?.message ||
          body?.error?.message ||
          error.message ||
          'Request failed'

    error.fieldErrors =
      body?.errors ||
      body?.error?.details ||
      null

    return Promise.reject(error)
  }
)

export default apiClient
