import { Clock3, History, PackagePlus, RefreshCw, SlidersHorizontal } from 'lucide-react'
import { motion } from 'motion/react'
import FloralCorner from '../../../components/botanical/FloralCorner'
import { formatDateTime } from '../utils/inventoryHelpers'

function InventoryHeader({ lastUpdated, isFetching, onRefresh, onStockIn, onAdjust, onHistory }) {
  return (
    <motion.header className="inventory-header glass-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
      <div className="inventory-header-copy"><p className="page-eyebrow">Ayudravya / Stock control</p><h1>Inventory Management</h1><p>Monitor, manage and track your product stock.</p>{lastUpdated && <span><Clock3 /> Last updated {formatDateTime(lastUpdated)}</span>}</div>
      <div className="inventory-header-actions"><button type="button" className="inventory-icon-button" onClick={onRefresh} disabled={isFetching} aria-label="Refresh inventory"><RefreshCw className={isFetching ? 'animate-spin' : ''} /></button><button type="button" className="inventory-button inventory-button--primary" onClick={onStockIn}><PackagePlus />Stock In</button><button type="button" className="inventory-button" onClick={onAdjust}><SlidersHorizontal />Stock Adjustment</button><button type="button" className="inventory-button" onClick={onHistory}><History />View Stock History</button></div>
      <FloralCorner className="inventory-header-floral" />
    </motion.header>
  )
}
export default InventoryHeader
