import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { inventoryApi } from '../api/inventoryApi'

export const inventoryKeys = {
  all: ['inventory'], list: (params) => ['inventory', 'list', params], movements: (params) => ['inventory', 'movements', params], reports: (params) => ['inventory', 'reports', params],
}

export function useInventory(params = {}) { return useQuery({ queryKey: inventoryKeys.list(params), queryFn: ({ signal }) => inventoryApi.list(params, signal), placeholderData: keepPreviousData }) }
