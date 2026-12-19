import InventoryTableRow from './InventoryTableRow'

const headers = ['#', 'Product / SKU', 'Category', 'Available', 'Reserved', 'In Transit', 'RTO', 'Quarantine', 'Damaged', 'Warehouse', 'Threshold', 'Status', 'Last Updated', 'Actions']
function InventoryTable({ items, page, permissions, actions }) {
  return <div className="inventory-table-wrap"><table className="inventory-table"><thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{items.map((item, index) => <InventoryTableRow key={item.id} item={item} index={index} page={page} pageSize={6} permissions={permissions} actions={actions} />)}</tbody></table></div>
}
export default InventoryTable
