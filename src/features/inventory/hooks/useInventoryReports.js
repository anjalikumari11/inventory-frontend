import { useQuery } from '@tanstack/react-query'
import { inventoryApi } from '../api/inventoryApi'
import { inventoryKeys } from './useInventory'
export function useInventoryReports(params = {}) { return useQuery({ queryKey: inventoryKeys.reports(params), queryFn: ({ signal }) => inventoryApi.report(params, signal) }) }
