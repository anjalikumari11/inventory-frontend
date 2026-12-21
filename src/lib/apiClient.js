import axios from 'axios'
import { clearAuthSession, getAccessToken, getRefreshToken, setAuthSession } from './authSession'

export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://192.168.1.16:4317'
export const isApiConfigured = Boolean(apiBaseUrl)
const withCredentials = import.meta.env.VITE_API_WITH_CREDENTIALS === 'true'

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials,
  timeout: 15_000,
  xsrfCookieName: import.meta.env.VITE_CSRF_COOKIE_NAME || 'XSRF-TOKEN',
  xsrfHeaderName: import.meta.env.VITE_CSRF_HEADER_NAME || 'X-XSRF-TOKEN',
})

const refreshClient = axios.create({ baseURL: apiBaseUrl, timeout:15_000, withCredentials })
let refreshPromise = null

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config || {}
    const status = error.response?.status
    const isAuthRequest = ['/api/auth/login','/api/auth/refresh','/api/auth/logout'].some((path) => original.url?.includes(path))

    if (status === 401 && !original._retry && !isAuthRequest && getRefreshToken()) {
      original._retry = true
      refreshPromise ||= refreshClient.post('/api/auth/refresh', { refreshToken:getRefreshToken() })
        .then(({ data }) => { setAuthSession(data); return data.accessToken })
        .finally(() => { refreshPromise = null })
      try {
        const token = await refreshPromise
        original.headers = { ...original.headers, Authorization:`Bearer ${token}` }
        return apiClient(original)
      } catch {
        clearAuthSession()
        window.dispatchEvent(new Event('ayudravya:unauthorized'))
      }
    }

    const body = error.response?.data
    const message = typeof body?.error === 'string' ? body.error : body?.message || body?.error?.message || error.message || 'Request failed'
    error.userMessage = message
    error.fieldErrors = body?.errors || body?.error?.details || null
    return Promise.reject(error)
  },
)

export default apiClient
