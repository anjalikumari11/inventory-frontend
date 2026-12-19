import { PackagePlus } from 'lucide-react'
import { formatQuantity, getStockStatus } from '../utils/inventoryHelpers'
import StockStatusBadge from './StockStatusBadge'

function LowStockAlerts({ items, onStockIn, canStockIn }) {
  const lowItems = items.filter((item) => getStockStatus(item) !== 'in')
  if (!lowItems.length) return <div className="inventory-empty glass-card"><h3>No low-stock products</h3><p>Every configured threshold is currently healthy.</p></div>
  return <section className="low-stock-grid">{lowItems.map((item) => { const progress = item.threshold ? Math.min(100, item.available / item.threshold * 100) : 0; return <article className="low-stock-card glass-card" key={item.id}><img src={item.image} alt={`${item.name} bottle`} /><div><StockStatusBadge item={item} /><h3>{item.name}</h3><p>{item.variant} · {item.sku}</p><div className="low-stock-values"><span>Available <strong>{formatQuantity(item.available)}</strong></span><span>Threshold <strong>{formatQuantity(item.threshold)}</strong></span></div><div className="low-stock-progress"><i style={{ width: `${progress}%` }} /></div><button type="button" disabled={!canStockIn} onClick={() => onStockIn(item)}><PackagePlus />Increase Stock</button></div></article> })}</section>
}
export default LowStockAlerts
