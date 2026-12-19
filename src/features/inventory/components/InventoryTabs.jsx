import { motion } from 'motion/react'

const tabs = [
  ['overview', 'Overview'], ['all', 'All Inventory'], ['history', 'Stock History'], ['low', 'Low Stock'], ['damaged', 'Damaged Stock'],
]

function InventoryTabs({ value, onChange, counts }) {
  return <nav className="inventory-tabs" aria-label="Inventory sections">{tabs.map(([id, label]) => <button type="button" key={id} onClick={() => onChange(id)} aria-current={value === id ? 'page' : undefined}>{value === id && <motion.span layoutId="inventory-tab-indicator" className="inventory-tab-indicator" />}<span>{label}{counts?.[id] != null && <small>{counts[id]}</small>}</span></button>)}</nav>
}
export default InventoryTabs
