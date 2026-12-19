import { useMemo, useState } from 'react'
import { inventoryMovementData, salesData } from '../data/chartData'

export function useDashboardFilters() {
  const [salesRange, setSalesRange] = useState('7')
  const [inventoryRange, setInventoryRange] = useState('7')
  const [productMetric, setProductMetric] = useState('revenue')

  const filteredSales = useMemo(() => salesData.slice(-Number(salesRange)), [salesRange])
  const filteredInventory = useMemo(
    () => inventoryMovementData.slice(-Number(inventoryRange)),
    [inventoryRange],
  )

  return {
    salesRange,
    setSalesRange,
    inventoryRange,
    setInventoryRange,
    productMetric,
    setProductMetric,
    filteredSales,
    filteredInventory,
  }
}
