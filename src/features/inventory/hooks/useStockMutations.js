import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { inventoryApi } from '../api/inventoryApi'
import { getApiErrorMessage } from '../utils/inventoryHelpers'
import { inventoryKeys } from './useInventory'

function useInventoryMutation(mutationFn, successMessage) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      toast.success(successMessage)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: inventoryKeys.all }),
        queryClient.invalidateQueries({ queryKey: ['products'] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
      ])
    },
    onError: async (error) => {
      if (error?.response?.status === 409) await queryClient.invalidateQueries({ queryKey: inventoryKeys.all })
      toast.error(getApiErrorMessage(error))
    },
  })
}

export const useStockIn = () => useInventoryMutation(inventoryApi.stockIn, 'Stock was added successfully.')
export const useStockAdjustment = () => useInventoryMutation(inventoryApi.adjust, 'Stock adjustment was recorded successfully.')
