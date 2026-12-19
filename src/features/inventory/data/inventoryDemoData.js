import productDummyData from '../../../data/productDummyData'
import { getWarehouseStock } from '../utils/inventoryHelpers'

const balances = [
  [1080, 96, 80, 18, 12, 5, 180], [980, 64, 52, 14, 8, 4, 160],
  [1120, 72, 60, 16, 10, 3, 190], [960, 51, 48, 9, 7, 5, 150],
  [1040, 88, 56, 21, 16, 6, 175], [90, 24, 44, 12, 8, 2, 120],
  [0, 18, 32, 6, 4, 1, 100], [74, 20, 38, 8, 5, 2, 100],
]

export const demoInventory = productDummyData.map((product, index) => {
  const [available, reserved, inTransit, rto, quarantine, damaged, threshold] = balances[index]
  const item = {
    id: `inv-${product.id}`, productId: product.id, variantId: product.id, name: product.name, variant: product.variant,
    sku: `AY-${product.name.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, '0')}`,
    category: product.category, image: product.image, available, reserved, inTransit, rto, quarantine, damaged,
    threshold, delivered: product.sold, productStatus: 'active', lastUpdated: new Date(Date.now() - index * 36e5).toISOString(),
  }
  return { ...item, warehouseStock: getWarehouseStock(item) }
})

export const demoMovements = [
  { id: 'MOV-2026-1201', inventoryId: 'inv-performance-royal', productId: 'performance-royal', name: 'Performance', variant: 'Royal', sku: 'AY-PER-001', image: '/images/performance-men.png', type: 'STOCK_IN', quantity: 250, sourceBucket: 'EXTERNAL', destinationBucket: 'AVAILABLE', previousBalance: 830, updatedBalance: 1080, purchaseReference: 'PO-2026-0188', adjustmentReason: 'New inventory received', performedBy: 'Admin Kumar', source: 'PURCHASE_RECEIPT', createdAt: '2026-12-16T08:45:00.000Z' },
  { id: 'MOV-2026-1202', inventoryId: 'inv-recover-mac-relax', productId: 'recover-mac-relax', name: 'Recover', variant: 'Mac Relax', sku: 'AY-REC-002', image: '/images/recover-men.png', type: 'ORDER_RESERVATION', quantity: 12, sourceBucket: 'AVAILABLE', destinationBucket: 'RESERVED', previousBalance: 992, updatedBalance: 980, orderReference: 'ORD-2026-1842', performedBy: 'System', source: 'ORDER_CONFIRMED', createdAt: '2026-12-16T09:20:00.000Z' },
  { id: 'MOV-2026-1203', inventoryId: 'inv-energy-mac-zion', productId: 'energy-mac-zion', name: 'Energy', variant: 'Mac Zion', sku: 'AY-ENE-003', image: '/images/energy-men.png', type: 'COURIER_PICKUP', quantity: 8, sourceBucket: 'RESERVED', destinationBucket: 'IN_TRANSIT', previousBalance: 80, updatedBalance: 72, orderReference: 'ORD-2026-1837', performedBy: 'System', source: 'SHIPMENT_EVENT', createdAt: '2026-12-16T10:05:00.000Z' },
  { id: 'MOV-2026-1204', inventoryId: 'inv-balance-mac-mdhuhar', productId: 'balance-mac-mdhuhar', name: 'Balance', variant: 'Mac Mdhuhar', sku: 'AY-BAL-005', image: '/images/balance-weight.png', type: 'RTO_RECEIVED', quantity: 6, sourceBucket: 'RTO', destinationBucket: 'QUARANTINE', previousBalance: 10, updatedBalance: 16, orderReference: 'ORD-2026-1760', performedBy: 'Admin Kumar', source: 'PHYSICAL_RTO_RECEIPT', createdAt: '2026-12-16T11:30:00.000Z' },
  { id: 'MOV-2026-1205', inventoryId: 'inv-burn-mac-fit', productId: 'burn-mac-fit', name: 'Burn', variant: 'Mac Fit', sku: 'AY-BUR-006', image: '/images/burn-weight.png', type: 'STOCK_ADJUSTMENT', quantity: -3, sourceBucket: 'AVAILABLE', destinationBucket: 'EXTERNAL', previousBalance: 93, updatedBalance: 90, adjustmentReason: 'Physical stock discrepancy', performedBy: 'Admin Kumar', source: 'MANUAL_ADJUSTMENT', createdAt: '2026-12-16T12:10:00.000Z' },
]

export const demoMovementTrend = [
  { date: '10 Dec', incoming: 320, outgoing: 248 }, { date: '11 Dec', incoming: 260, outgoing: 284 },
  { date: '12 Dec', incoming: 410, outgoing: 306 }, { date: '13 Dec', incoming: 280, outgoing: 332 },
  { date: '14 Dec', incoming: 360, outgoing: 298 }, { date: '15 Dec', incoming: 440, outgoing: 354 },
  { date: '16 Dec', incoming: 380, outgoing: 371 },
]

export const demoPermissions = { canStockIn: true, canAdjust: true, canViewMovements: true }
