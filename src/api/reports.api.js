import apiClient from '../lib/apiClient'

export const reportsApi = {
  async state(signal) { const { data } = await apiClient.get('/api/state', { signal }); return data },
  async reports(params = {}, signal) { const { data } = await apiClient.get('/api/reports', { params, signal }); return data },
  async sales(params = {}, signal) { const { data } = await apiClient.get('/api/sales', { params, signal }); return data },
  async exportWorkbook(type, params = {}) { const response = await apiClient.get(`/api/export/${encodeURIComponent(type)}`, { params, responseType:'blob' }); return response },
}
