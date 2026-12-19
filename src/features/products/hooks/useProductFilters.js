import { useDeferredValue, useMemo, useState } from 'react'

export function useProductFilters(products = []) {
  const [category, setCategory] = useState('All Products')
  const [status, setStatus] = useState('all')
  const [search, setSearch] = useState('')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const deferredSearch = useDeferredValue(search.trim().toLowerCase())
  const pageSize = 4

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All Products' || product.category === category
    const matchesStatus = status === 'all' || product.status === status
    const matchesSearch = !deferredSearch || `${product.name} ${product.variant} ${product.sku}`.toLowerCase().includes(deferredSearch)
    return matchesCategory && matchesStatus && matchesSearch
  }), [products, category, status, deferredSearch])

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visibleProducts = filteredProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const changeAndReset = (setter) => (value) => { setter(value); setPage(1) }

  return {
    category, status, search, view, page: currentPage, pageCount, filteredProducts, visibleProducts,
    setCategory: changeAndReset(setCategory), setStatus: changeAndReset(setStatus),
    setSearch: changeAndReset(setSearch), setView, setPage,
  }
}
