import apiClient from '../lib/apiClient'
import { clearAuthSession, getRefreshToken, setAuthSession } from '../lib/authSession'

export const authApi = {
  async login(credentials) { const { data } = await apiClient.post('/api/auth/login', credentials); setAuthSession(data); return data },
  async me() { const { data } = await apiClient.get('/api/auth/me'); return data },
  async session() { const { data } = await apiClient.get('/api/session'); return data },
  async refresh() { const { data } = await apiClient.post('/api/auth/refresh', { refreshToken: getRefreshToken() }); setAuthSession(data); return data },
  async logout() { try { const { data } = await apiClient.post('/api/auth/logout', {}); return data } finally { clearAuthSession() } },
}
