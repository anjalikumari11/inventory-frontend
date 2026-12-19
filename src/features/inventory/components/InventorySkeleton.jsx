function InventorySkeleton() { return <div className="inventory-skeleton"><div className="inventory-skeleton-header" /> <div className="inventory-stats">{Array.from({ length: 9 }, (_, index) => <div className="inventory-skeleton-card" key={index} />)}</div><div className="inventory-skeleton-table" /></div> }
export default InventorySkeleton
