import apiClient from '../lib/apiClient'

const orderPath = (id, suffix = '') => `/api/orders/${encodeURIComponent(id)}${suffix}`

export const ordersApi = {
  async list(params = {}, signal) { const { data } = await apiClient.get('/api/orders', { params, signal }); return data },
  async create(payload) { const { data } = await apiClient.post('/api/orders', payload); return data },
  async get(id, signal) { const { data } = await apiClient.get(orderPath(id), { signal }); return data },
  async confirm(id) { const { data } = await apiClient.post(orderPath(id, '/confirm'), {}); return data },
  async cancel(id) { const { data } = await apiClient.post(orderPath(id, '/cancel'), {}); return data },
  async inspect(id, payload) { const { data } = await apiClient.post(orderPath(id, '/inspect'), payload); return data },
}
