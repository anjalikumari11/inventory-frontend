import { useQuery } from '@tanstack/react-query'
import { productApi } from '../api/productApi'

export const productKeys = { all: ['products'], detail: (id) => ['products', id] }

export function useProducts() {
  return useQuery({ queryKey: productKeys.all, queryFn: ({ signal }) => productApi.list({ signal }) })
}

export function useProduct(productId) {
  return useQuery({ queryKey: productKeys.detail(productId), queryFn: ({ signal }) => productApi.get(productId, { signal }) })
}
