export const getWarehouseStock = (item) => item.available + item.reserved + item.quarantine + item.damaged
export const getTrackedStock = (item) => getWarehouseStock(item) + item.inTransit + item.rto
export const getStockStatus = (item) => item.available === 0 ? 'out' : item.threshold != null && item.available <= item.threshold ? 'low' : 'in'
export const formatQuantity = (value) => Number(value || 0).toLocaleString('en-IN')
export const formatDateTime = (value) => value ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : '—'
export const createIdempotencyKey = () => globalThis.crypto?.randomUUID?.() || `inventory-${Date.now()}-${Math.random().toString(36).slice(2)}`

export function getApiErrorMessage(error) {
  if (error?.response?.status === 403) return 'You do not have permission to perform this inventory action.'
  if (error?.response?.status === 409) return error.userMessage || 'Inventory changed on the server. Balances were refreshed; review and retry.'
  return error?.userMessage || error?.message || 'Unable to complete the inventory request.'
}
