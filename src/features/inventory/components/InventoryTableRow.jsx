import { formatDateTime, formatQuantity, getWarehouseStock } from '../utils/inventoryHelpers'
import InventoryActions from './InventoryActions'
import StockStatusBadge from './StockStatusBadge'

function QuantityCell({ value, muted = false }) { return <td className={`inventory-number ${muted ? 'is-muted' : ''}`}>{formatQuantity(value)}</td> }
function InventoryTableRow({ item, index, page, pageSize, permissions, actions }) {
  return <tr><td>{(page - 1) * pageSize + index + 1}</td><td className="inventory-product-cell"><img src={item.image} alt="" loading="lazy" /><div><strong>{item.name}</strong><span>{item.variant}</span><small>{item.sku}</small></div></td><td>{item.category}</td><QuantityCell value={item.available} /><QuantityCell value={item.reserved} muted /><QuantityCell value={item.inTransit} muted /><QuantityCell value={item.rto} muted /><QuantityCell value={item.quarantine} muted /><QuantityCell value={item.damaged} muted /><QuantityCell value={getWarehouseStock(item)} /><QuantityCell value={item.threshold ?? 0} muted /><td><StockStatusBadge item={item} /></td><td className="inventory-date">{formatDateTime(item.lastUpdated)}</td><td className="inventory-sticky-actions"><InventoryActions item={item} permissions={permissions} {...actions} /></td></tr>
}
export default InventoryTableRow
