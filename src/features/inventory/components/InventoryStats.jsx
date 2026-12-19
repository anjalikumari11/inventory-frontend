import { AlertTriangle, Boxes, CircleCheck, CircleDashed, PackageCheck, PackageX, ShieldAlert, Truck, Warehouse } from 'lucide-react'
import { getWarehouseStock } from '../utils/inventoryHelpers'
import InventoryStatCard from './InventoryStatCard'

function InventoryStats({ items }) {
  const total = (key) => items.reduce((sum, item) => sum + Number(item[key] || 0), 0)
  const stats = [
    { label: 'Warehouse Stock', value: items.reduce((sum, item) => sum + getWarehouseStock(item), 0), description: 'Available + reserved + held stock', icon: Warehouse, tone: 'lavender' },
    { label: 'Available Stock', value: total('available'), description: 'Ready for reservation', icon: CircleCheck, tone: 'sage' },
    { label: 'Reserved Stock', value: total('reserved'), description: 'Committed to confirmed orders', icon: Boxes, tone: 'purple' },
    { label: 'In Transit', value: total('inTransit'), description: 'With courier after pickup', icon: Truck, tone: 'blue' },
    { label: 'RTO Stock', value: total('rto'), description: 'Returning to origin', icon: CircleDashed, tone: 'gold' },
    { label: 'Quarantine', value: total('quarantine'), description: 'Awaiting warehouse inspection', icon: ShieldAlert, tone: 'pink' },
    { label: 'Damaged Stock', value: total('damaged'), description: 'Unavailable damaged units', icon: PackageX, tone: 'rose' },
    { label: 'Low Stock Products', value: items.filter((item) => item.available <= item.threshold).length, description: 'At or below configured threshold', icon: AlertTriangle, tone: 'gold' },
    { label: 'Delivered Units', value: total('delivered'), description: 'Reporting period · not physical stock', icon: PackageCheck, tone: 'sage' },
  ]
  return <section className="inventory-stats" aria-label="Inventory summary">{stats.map((stat, index) => <InventoryStatCard key={stat.label} {...stat} index={index} />)}</section>
}
export default InventoryStats
