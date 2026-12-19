import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { inventoryApi } from '../api/inventoryApi'
import { inventoryKeys } from './useInventory'
export function useStockMovements(params = {}) { return useQuery({ queryKey: inventoryKeys.movements(params), queryFn: ({ signal }) => inventoryApi.movements(params, signal), placeholderData: keepPreviousData }) }
