import apiClient from '../lib/apiClient'

const path = (id, action) => `/api/orders/${encodeURIComponent(id)}/${action}`

export const shadowfaxApi = {
  async checkServiceability(id) { const { data } = await apiClient.post(path(id, 'service'), {}); return data },
  async book(id, payload) { const { data } = await apiClient.post(path(id, 'book'), payload); return data },
  async sync(id, payload = {}) { const { data } = await apiClient.post(path(id, 'sync'), payload); return data },
  async requestCancellation(id) { const { data } = await apiClient.post(path(id, 'cancel-request'), {}); return data },
  async clearUnbooked(id, payload) { const { data } = await apiClient.post(path(id, 'clear-unbooked'), payload); return data },
  async verifyLabel(id, payload) { const { data } = await apiClient.post(path(id, 'check-label'), payload); return data },
  async label(id, download = false) { const response = await apiClient.get(path(id, 'label'), { params:download?{download:'1'}:undefined, responseType:'blob' }); return response },
}
