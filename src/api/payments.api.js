import apiClient from '../lib/apiClient'

export const paymentsApi = {
  async list(params = {}, signal) { const { data } = await apiClient.get('/api/payments', { params, signal }); return data },
  async update(orderId, payload) { const { data } = await apiClient.post(`/api/orders/${encodeURIComponent(orderId)}/payment`, payload); return data },
  async createPayout(payload) { const { data } = await apiClient.post('/api/payouts', payload); return data },
}
