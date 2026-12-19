import { Banknote, PackageSearch, RotateCcw, Truck } from 'lucide-react'

export const heroMetrics = [
  { label: 'Total Revenue', value: '₹12.84L', change: '+12.6%', progress: 78 },
  { label: 'Total Orders', value: '1,284', change: '+8.4%', progress: 64 },
  { label: 'Total Inventory', value: '8,420', change: '8 products', progress: 86 },
]

export const actionQueue = [
  { id: 1, label: 'Low stock products', detail: 'Review reorder levels', count: 3, tone: 'warning', icon: PackageSearch, path: '/inventory' },
  { id: 2, label: 'Orders pending shipment', detail: 'Ready for dispatch', count: 24, tone: 'success', icon: Truck, path: '/shipments' },
  { id: 3, label: 'RTO shipments received', detail: 'Awaiting reconciliation', count: 8, tone: 'warning', icon: RotateCcw, path: '/rto' },
  { id: 4, label: 'Pending COD settlements', detail: 'Settlement due this week', count: 12, tone: 'neutral', icon: Banknote, path: '/payments' },
]
