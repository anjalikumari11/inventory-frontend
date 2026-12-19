import { PackagePlus, SlidersHorizontal, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect } from 'react'
import ProductStockTrendChart from '../charts/ProductStockTrendChart'
import { formatQuantity, getWarehouseStock } from '../utils/inventoryHelpers'
import StockMovementTable from './StockMovementTable'
import StockStatusBadge from './StockStatusBadge'

function InventoryDetailsDrawer({ open, item, movements, onClose, onStockIn, onAdjust, canStockIn, canAdjust }) {
  useEffect(() => { if (!open) return undefined; const handle = (event) => { if (event.key === 'Escape') onClose() }; document.addEventListener('keydown', handle); return () => document.removeEventListener('keydown', handle) }, [open, onClose])
  if (!open || !item) return null
  const balances = [['Available',item.available],['Reserved',item.reserved],['In Transit',item.inTransit],['RTO',item.rto],['Quarantine',item.quarantine],['Damaged',item.damaged],['Warehouse On-Hand',getWarehouseStock(item)],['Delivered Period',item.delivered]]
  return <motion.div className="inventory-drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onMouseDown={onClose}><motion.aside className="inventory-drawer" role="dialog" aria-modal="true" aria-labelledby="inventory-details-title" initial={{ x: '100%' }} animate={{ x: 0 }} transition={{ duration: .3, ease: [0.22,1,.36,1] }} onMouseDown={(event) => event.stopPropagation()}><header><div><p>SKU inventory details</p><h2 id="inventory-details-title">{item.name} — {item.variant}</h2></div><button type="button" onClick={onClose} aria-label="Close inventory details"><X /></button></header><div className="inventory-details-product"><div><img src={item.image} alt={`${item.name} ${item.variant} bottle`} /></div><article><StockStatusBadge item={item} /><p>{item.category}</p><strong>{item.sku}</strong><span>Threshold: {formatQuantity(item.threshold)}</span><div><button type="button" disabled={!canStockIn} onClick={() => onStockIn(item)}><PackagePlus />Increase Stock</button><button type="button" disabled={!canAdjust} onClick={() => onAdjust(item)}><SlidersHorizontal />Adjust Stock</button></div></article></div><section className="inventory-details-balances">{balances.map(([label,value]) => <div key={label}><span>{label}</span><strong>{formatQuantity(value)}</strong></div>)}</section><section className="inventory-details-chart"><h3>Product Stock Trend</h3><ProductStockTrendChart /></section><section><h3>Recent Movements</h3><StockMovementTable movements={movements.slice(0,5)} productId={item.productId} /></section></motion.aside></motion.div>
}
export default InventoryDetailsDrawer
