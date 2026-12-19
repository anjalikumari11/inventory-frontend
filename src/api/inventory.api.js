import apiClient from '../lib/apiClient'

export const inventoryApi = {
  async list(params = {}, signal) { const { data } = await apiClient.get('/api/inventory', { params, signal }); return data },
  async movements(params = {}, signal) { const { data } = await apiClient.get('/api/movements', { params, signal }); return data },
  async createProduct(payload) { const { data } = await apiClient.post('/api/products', payload); return data },
  async updateProduct(sku, payload) { const { data } = await apiClient.post(`/api/products/${encodeURIComponent(sku)}`, payload); return data },
  async archiveProduct(sku, archived) { const { data } = await apiClient.post(`/api/products/${encodeURIComponent(sku)}/archive`, { archived }); return data },
  async adjustProduct(sku, payload) { const { data } = await apiClient.post(`/api/products/${encodeURIComponent(sku)}/adjust`, payload); return data },
}
