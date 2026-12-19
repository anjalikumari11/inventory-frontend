import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import OrderDetailsDrawer from '../components/OrderDetailsDrawer'
import OrdersAnalytics from '../components/OrdersAnalytics'
import OrdersFilterDrawer from '../components/OrdersFilterDrawer'
import OrdersHeader from '../components/OrdersHeader'
import OrdersPagination from '../components/OrdersPagination'
import OrdersStats from '../components/OrdersStats'
import OrdersTable from '../components/OrdersTable'
import OrdersTabs from '../components/OrdersTabs'
import OrdersToolbar from '../components/OrdersToolbar'
import ErrorState from '../../../components/ui/ErrorState'
import { paymentStatusMeta } from '../data/ordersDemoData'
import { useOrders } from '../hooks/useOrders'
import '../styles/orders.css'

const pageSize = 5
const initialFilters = { paymentStatus:'', paymentMethod:'', shipment:'' }

const matchesTab = (order, tab) => {
  if (tab === 'all') return true
  if (tab === 'pending') return ['draft', 'confirmed', 'packed'].includes(order.status)
  if (tab === 'transit') return ['in_transit', 'out_for_delivery'].includes(order.status)
  if (tab === 'exceptions') return ['ndr', 'rto'].includes(order.status)
  return order.status === tab
}

function OrdersPage() {
  const ordersQuery = useOrders()
  const orders = useMemo(() => ordersQuery.data ?? [], [ordersQuery.data])
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [filters, setFilters] = useState(initialFilters)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [analyticsOpen, setAnalyticsOpen] = useState(true)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setQuery(search.trim().toLowerCase())
      setPage(1)
    }, 250)
    return () => window.clearTimeout(timeout)
  }, [search])

  const filteredOrders = useMemo(() => orders.filter((order) => {
    const searchable = [order.id, order.customer.name, order.customer.phone, order.awb, ...order.items.flatMap((item) => [item.product.name, item.product.variant])].filter(Boolean).join(' ').toLowerCase()
    const searchMatch = !query || searchable.includes(query)
    const statusMatch = !status || order.status === status
    const paymentMatch = !filters.paymentStatus || order.paymentStatus === filters.paymentStatus
    const methodMatch = !filters.paymentMethod || order.paymentMethod === filters.paymentMethod
    const shipmentMatch = !filters.shipment || (filters.shipment === 'booked' ? Boolean(order.awb) : !order.awb)
    return matchesTab(order, tab) && searchMatch && statusMatch && paymentMatch && methodMatch && shipmentMatch
  }), [filters, orders, query, status, tab])

  const pages = Math.max(1, Math.ceil(filteredOrders.length / pageSize))
  const safePage = Math.min(page, pages)
  const pageOrders = filteredOrders.slice((safePage - 1) * pageSize, safePage * pageSize)
  const activeChips = [
    status && { key:'status', label:`Status: ${status.replaceAll('_', ' ')}` },
    filters.paymentStatus && { key:'paymentStatus', label:`Payment: ${paymentStatusMeta[filters.paymentStatus]?.label}` },
    filters.paymentMethod && { key:'paymentMethod', label:`Method: ${filters.paymentMethod}` },
    filters.shipment && { key:'shipment', label:`Shipment: ${filters.shipment === 'booked' ? 'Booked' : 'Not booked'}` },
  ].filter(Boolean)

  const removeChip = (key) => {
    if (key === 'status') setStatus('')
    else setFilters((current) => ({ ...current, [key]: '' }))
    setPage(1)
  }

  if(ordersQuery.isLoading)return <div className="orders-page orders-empty"><h3>Loading orders…</h3></div>
  if(ordersQuery.isError)return <div className="orders-page"><ErrorState title="Orders could not be loaded" onRetry={ordersQuery.refetch}/></div>
  return (
    <motion.main className="orders-page" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ duration:.38 }}>
      <OrdersHeader onRefresh={ordersQuery.refetch} isFetching={ordersQuery.isFetching}/>
      <OrdersStats orders={orders} />
      <OrdersAnalytics open={analyticsOpen} onToggle={() => setAnalyticsOpen((current) => !current)} orders={orders} />
      <section className="orders-workspace">
        <OrdersTabs value={tab} onChange={(value) => { setTab(value); setPage(1) }} orders={orders} />
        <OrdersToolbar search={search} onSearch={setSearch} status={status} onStatus={(value) => { setStatus(value); setPage(1) }} activeChips={activeChips} onRemoveChip={removeChip} onOpenFilters={() => setFiltersOpen(true)} />
        <OrdersTable orders={pageOrders} onView={setSelectedOrder} />
        <OrdersPagination page={safePage} pages={pages} total={filteredOrders.length} from={(safePage - 1) * pageSize + 1} to={Math.min(safePage * pageSize, filteredOrders.length)} onChange={setPage} />
      </section>
      <AnimatePresence>{selectedOrder && <OrderDetailsDrawer order={selectedOrder} onClose={() => setSelectedOrder(null)} />}</AnimatePresence>
      {filtersOpen && <OrdersFilterDrawer open value={filters} onApply={(value) => { setFilters(value); setPage(1) }} onClose={() => setFiltersOpen(false)} />}
    </motion.main>
  )
}

export default OrdersPage
