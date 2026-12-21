import { inventoryApi } from '../../../api/inventory.api'

function normalizeProduct(row) {
  const sku = String(row.sku ?? row.id ?? '')
  return { ...row, id: sku, sku, name: row.name ?? sku, variant: row.variant ?? row.kind ?? 'Product', category: row.kind ?? 'Product', kind: row.kind ?? 'Product', image: row.photo ?? row.image ?? '/images/logo.png', price: Number(row.price ?? 0), stock: Number(row.stock ?? row.available ?? row.quantity ?? 0), available: !row.archived, status: row.archived ? 'archived' : 'active', threshold: Number(row.threshold ?? 0), description: row.description ?? `${row.name ?? sku} inventory item`, purchasePrice: Number(row.purchasePrice ?? 0), gst: Number(row.gst ?? 0), weight: String(row.weight ?? ''), dimensions: String(row.dimensions ?? ''), capsuleCount: row.capsuleCount ?? row.kind ?? 'Product' }
}

function toPayload(values, existing = {}) {
  return { sku: existing.sku ?? values.sku, name: values.name, kind: existing.kind ?? values.kind ?? values.category ?? 'Product', price: Number(values.price), opening: Number(values.opening ?? existing.opening ?? 0), threshold: Number(values.threshold ?? existing.threshold ?? 0), ...(values.image?.startsWith('data:image/') ? { photo: values.image } : {}), components: values.components ?? existing.components ?? [], rules: values.rules ?? existing.rules ?? [] }
}

export const productApi = {
  async list({ signal } = {}) { const [active, archived] = await Promise.all([inventoryApi.list({ archive: 'no' }, signal), inventoryApi.list({ archive: 'yes' }, signal)]); const unique = new Map([...active, ...archived].map((row) => [String(row.sku ?? row.id), row])); return Array.from(unique.values()).map(normalizeProduct) },
  async get(id, options = {}) { const products = await productApi.list(options); return products.find((product) => product.id === id) || null },
  async create(values) { return normalizeProduct(await inventoryApi.createProduct(toPayload(values))) },
  async update({ id, values }) { return normalizeProduct(await inventoryApi.updateProduct(id, toPayload(values, { sku: id, kind: values.kind ?? values.category }))) },
  async archive(id) { return normalizeProduct(await inventoryApi.archiveProduct(id, true)) },
}
