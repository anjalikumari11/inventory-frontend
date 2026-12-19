import { getStockStatus } from '../utils/inventoryHelpers'

const labels = { in: 'In Stock', low: 'Low Stock', out: 'Out of Stock' }
function StockStatusBadge({ item }) { const status = getStockStatus(item); return <span className={`inventory-status inventory-status--${status}`}>{labels[status]}</span> }
export default StockStatusBadge
