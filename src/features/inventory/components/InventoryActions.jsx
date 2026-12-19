import { Eye, History, Minus, Plus, SlidersHorizontal } from 'lucide-react'

function ActionButton({ label, tone, onClick, disabled, children }) { return <button type="button" className={`inventory-action inventory-action--${tone}`} onClick={onClick} disabled={disabled} aria-label={label} title={disabled ? `${label} unavailable` : label}>{children}<span role="tooltip">{label}</span></button> }
function InventoryActions({ item, permissions, onStockIn, onStockOut, onAdjust, onHistory, onDetails }) {
  return <div className="inventory-actions"><ActionButton label={`Increase stock for ${item.name}`} tone="increase" disabled={!permissions.canStockIn} onClick={() => onStockIn(item)}><Plus /></ActionButton><ActionButton label={`Decrease stock for ${item.name}`} tone="decrease" disabled={!permissions.canAdjust || item.available <= 0} onClick={() => onStockOut(item)}><Minus /></ActionButton><ActionButton label={`Adjust stock for ${item.name}`} tone="adjust" disabled={!permissions.canAdjust} onClick={() => onAdjust(item)}><SlidersHorizontal /></ActionButton><ActionButton label={`View movement history for ${item.name}`} tone="history" onClick={() => onHistory(item)}><History /></ActionButton><ActionButton label={`View inventory details for ${item.name}`} tone="details" onClick={() => onDetails(item)}><Eye /></ActionButton></div>
}
export default InventoryActions
