import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { animationConfig } from '../../../constants/animationConfig'
import ActionQueue from '../components/ActionQueue'
import DashboardHeader from '../components/DashboardHeader'
import InventoryMovementChart from '../components/InventoryMovementChart'
import OrderStatusChart from '../components/OrderStatusChart'
import ProductHero from '../components/ProductHero'
import ProductPerformanceChart from '../components/ProductPerformanceChart'
import SalesOverviewChart from '../components/SalesOverviewChart'
import ErrorState from '../../../components/ui/ErrorState'
import { useDashboardData } from '../hooks/useDashboardData'
import '../styles/animations.css'
import '../styles/dashboard.css'

function DashboardPage() {
  const prefersReducedMotion = useReducedMotion()
  const dashboard = useDashboardData()
  const [salesRange,setSalesRange]=useState('7')
  const [inventoryRange,setInventoryRange]=useState('7')
  const [productMetric,setProductMetric]=useState('stock')

  if(dashboard.isError)return <ErrorState title="Dashboard data could not be loaded" onRetry={dashboard.refetch}/>

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={prefersReducedMotion ? { duration: 0 } : animationConfig.page}
      className="mx-auto w-full max-w-[1680px]"
    >
      <DashboardHeader onRefresh={dashboard.refetch} isLoading={dashboard.isLoading}/>
      <ProductHero metrics={dashboard.metrics} />
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-4"><SalesOverviewChart index={0} data={dashboard.sales.slice(-Number(salesRange))} range={salesRange} onRangeChange={setSalesRange} /></div>
        <div className="xl:col-span-4"><OrderStatusChart index={1} data={dashboard.statuses} /></div>
        <div className="md:col-span-2 xl:col-span-4"><ProductPerformanceChart index={2} products={dashboard.products} metric={productMetric} onMetricChange={setProductMetric} /></div>
        <div className="xl:col-span-5"><ActionQueue index={3} items={dashboard.actionItems} /></div>
        <div className="md:col-span-2 xl:col-span-7"><InventoryMovementChart index={4} data={dashboard.movements.slice(-Number(inventoryRange))} range={inventoryRange} onRangeChange={setInventoryRange} /></div>
      </div>
    </motion.div>
  )
}

export default DashboardPage
