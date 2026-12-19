import { useMutation, useQueryClient } from '@tanstack/react-query'
import { productApi } from '../api/productApi'
import { productKeys } from './useProducts'

export function useProductMutations() {
  const queryClient = useQueryClient()
  const invalidate = () => queryClient.invalidateQueries({ queryKey: productKeys.all })
  return {
    createProduct: useMutation({ mutationFn: productApi.create, onSuccess: invalidate }),
    updateProduct: useMutation({ mutationFn: productApi.update, onSuccess: invalidate }),
    archiveProduct: useMutation({ mutationFn: productApi.archive, onSuccess: invalidate }),
  }
}
