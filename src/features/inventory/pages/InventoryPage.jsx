import { motion } from 'motion/react'
import ErrorState from '../../../components/ui/ErrorState'
import StockDistributionChart from '../charts/StockDistributionChart'
import StockMovementChart from '../charts/StockMovementChart'
import ProductStockChart from '../charts/ProductStockChart'
import InventoryDetailsDrawer from '../components/InventoryDetailsDrawer'
import InventoryFilters from '../components/InventoryFilters'
import InventoryHeader from '../components/InventoryHeader'
import InventoryPagination from '../components/InventoryPagination'
import InventorySkeleton from '../components/InventorySkeleton'
import InventoryStats from '../components/InventoryStats'
import InventoryTable from '../components/InventoryTable'
import InventoryTabs from '../components/InventoryTabs'
import LowStockAlerts from '../components/LowStockAlerts'
import StockAdjustmentModal from '../components/StockAdjustmentModal'
import StockInModal from '../components/StockInModal'
import StockMovementTable from '../components/StockMovementTable'
import StockOutModal from '../components/StockOutModal'
import { useInventory } from '../hooks/useInventory'
import { useInventoryFilters } from '../hooks/useInventoryFilters'
import { useInventoryReports } from '../hooks/useInventoryReports'
import { useStockMovements } from '../hooks/useStockMovements'
import { useInventoryUiStore } from '../store/inventoryUiStore'
import '../styles/inventory.css'

function InventoryPage() {
  const inventoryQuery = useInventory()
  const movementsQuery = useStockMovements()
  const reportsQuery = useInventoryReports({ range: '7' })
  const response = inventoryQuery.data || {}
  const items = Array.isArray(response) ? response : response.items || response.data || []
  const movementsResponse = movementsQuery.data || {}
  const movements = Array.isArray(movementsResponse) ? movementsResponse : movementsResponse.items || movementsResponse.data || []
  const permissions = response.permissions || { canStockIn: false, canAdjust: false, canViewMovements: false }
  const filters = useInventoryFilters(items)
  const { activeTab, setActiveTab, modal, selectedItem, openModal, closeModal, detailsOpen, openDetails, closeDetails } = useInventoryUiStore()
  const lowItems = items.filter((item) => item.available <= item.threshold)
  const damagedItems = items.filter((item) => item.damaged > 0)
  const actions = {
    onStockIn: (item) => openModal('stock-in', item), onStockOut: (item) => openModal('stock-out', item), onAdjust: (item) => openModal('adjust', item),
    onHistory: () => setActiveTab('history'), onDetails: openDetails,
  }
  const counts = { all: items.length, history: movements.length, low: lowItems.length, damaged: damagedItems.length }

  if (inventoryQuery.isLoading) return <div className="inventory-page"><InventorySkeleton /></div>
  if (inventoryQuery.isError) return <div className="inventory-page"><ErrorState title="Inventory could not be loaded" onRetry={inventoryQuery.refetch} /></div>
  return <motion.div className="inventory-page" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
    <InventoryHeader lastUpdated={response.lastUpdated} isFetching={inventoryQuery.isFetching} onRefresh={() => inventoryQuery.refetch()} onStockIn={() => openModal('stock-in')} onAdjust={() => openModal('adjust')} onHistory={() => setActiveTab('history')} />
    {response.source === 'demo' && <div className="inventory-demo-banner"><strong>Read-only demo data</strong><span>FRONTEND.md, BACKEND.md and VITE_API_BASE_URL are missing. Stock actions can be reviewed but cannot be submitted.</span></div>}
    <InventoryStats items={items} />
    <InventoryTabs value={activeTab} onChange={setActiveTab} counts={counts} />
    <div className="inventory-tab-content">
      {activeTab === 'overview' && <><section className="inventory-chart-grid"><StockMovementChart data={reportsQuery.data?.movementTrend || []} /><StockDistributionChart items={items} /><ProductStockChart items={items} /></section><section className="inventory-overview-alerts"><div><p className="page-eyebrow">Attention required</p><h2>Low Stock Alerts</h2></div><LowStockAlerts items={items} onStockIn={(item) => openModal('stock-in', item)} canStockIn={permissions.canStockIn} /></section></>}
      {activeTab === 'all' && <><InventoryFilters items={items} filters={filters} />{filters.visible.length ? <InventoryTable items={filters.visible} page={filters.page} permissions={permissions} actions={actions} /> : <div className="inventory-empty glass-card"><h3>No matching products</h3><p>Reset filters or try another product name or SKU.</p><button type="button" onClick={filters.reset}>Reset filters</button></div>}<InventoryPagination page={filters.page} pageCount={filters.pageCount} onChange={filters.setPage} /></>}
      {activeTab === 'history' && (movementsQuery.isError ? <ErrorState title="Stock movement history could not be loaded" onRetry={movementsQuery.refetch} /> : <StockMovementTable movements={movements} />)}
      {activeTab === 'low' && <LowStockAlerts items={items} onStockIn={(item) => openModal('stock-in', item)} canStockIn={permissions.canStockIn} />}
      {activeTab === 'damaged' && (damagedItems.length ? <InventoryTable items={damagedItems} page={1} permissions={permissions} actions={actions} /> : <div className="inventory-empty glass-card"><h3>No damaged stock</h3><p>No SKU currently reports units in the damaged bucket.</p></div>)}
    </div>
    {modal === 'stock-in' && <StockInModal key={`stock-in-${selectedItem?.id || 'new'}`} open onClose={closeModal} items={items} selectedItem={selectedItem} />}
    {modal === 'stock-out' && <StockOutModal key={`stock-out-${selectedItem?.id || 'new'}`} open onClose={closeModal} items={items} selectedItem={selectedItem} />}
    {modal === 'adjust' && <StockAdjustmentModal key={`adjust-${selectedItem?.id || 'new'}`} open onClose={closeModal} items={items} selectedItem={selectedItem} />}
    <InventoryDetailsDrawer open={detailsOpen} item={selectedItem} movements={movements} onClose={closeDetails} onStockIn={(item) => openModal('stock-in', item)} onAdjust={(item) => openModal('adjust', item)} canStockIn={permissions.canStockIn} canAdjust={permissions.canAdjust} />
  </motion.div>
}
export default InventoryPage
