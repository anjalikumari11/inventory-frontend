import { ChevronDown, TrendingUp } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { buildOrderTrend } from '../api/ordersAdapter'
import OrderStatusDistribution from '../charts/OrderStatusDistribution'
import OrderTrendsChart from '../charts/OrderTrendsChart'

function OrdersAnalytics({ open, onToggle, orders }) {
  return <section className="orders-analytics-section"><div className="orders-section-heading"><div><p>PERFORMANCE</p><h2>Order analytics</h2></div><button type="button" onClick={onToggle}>{open?'Hide':'Show'} Analytics <ChevronDown className={open?'rotate-180':''}/></button></div><AnimatePresence initial={false}>{open&&<motion.div className="orders-analytics" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} transition={{duration:.28}}><article className="orders-analytics-card orders-analytics-card--trend"><header><div><i><TrendingUp/></i><span><strong>Order Trends</strong><small>API volume · visible period</small></span></div></header><OrderTrendsChart data={buildOrderTrend(orders)}/></article><article className="orders-analytics-card"><header><div><span><strong>Status Distribution</strong><small>Visible API orders</small></span></div></header><OrderStatusDistribution orders={orders}/></article></motion.div>}</AnimatePresence></section>
}

export default OrdersAnalytics
