import { useDeferredValue, useMemo, useState } from 'react'
import { getStockStatus } from '../utils/inventoryHelpers'

export function useInventoryFilters(items = []) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [sort, setSort] = useState('name-asc')
  const [page, setPage] = useState(1)
  const deferredSearch = useDeferredValue(search.trim().toLowerCase())
  const pageSize = 6
  const filtered = useMemo(() => {
    const result = items.filter((item) => (!deferredSearch || `${item.name} ${item.variant} ${item.sku}`.toLowerCase().includes(deferredSearch)) && (category === 'all' || item.category === category) && (status === 'all' || getStockStatus(item) === status))
    return [...result].sort((a, b) => sort === 'available-asc' ? a.available - b.available : sort === 'available-desc' ? b.available - a.available : sort === 'updated-desc' ? new Date(b.lastUpdated) - new Date(a.lastUpdated) : a.name.localeCompare(b.name))
  }, [items, deferredSearch, category, status, sort])
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const reset = () => { setSearch(''); setCategory('all'); setStatus('all'); setSort('name-asc'); setPage(1) }
  return { search, category, status, sort, page: currentPage, pageCount, filtered, visible, setSearch: (value) => { setSearch(value); setPage(1) }, setCategory: (value) => { setCategory(value); setPage(1) }, setStatus: (value) => { setStatus(value); setPage(1) }, setSort, setPage, reset }
}
