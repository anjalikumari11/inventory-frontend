import { Banknote, CheckCircle2, Clock3, ShoppingBag } from 'lucide-react'
import { motion } from 'motion/react'
import AnimatedCounter from '../../../components/ui/AnimatedCounter'
import { formatCurrency } from '../../../utils/formatCurrency'

function OrdersStats({ orders }) {
  const pending = orders.filter((order) => ['draft','confirmed','packed'].includes(order.status)).length
  const delivered = orders.filter((order) => order.status === 'delivered').length
  const outstandingCod = orders.filter((order) => !['delivered','cancelled'].includes(order.status)).reduce((sum, order) => sum + order.cod, 0)
  const stats = [
    { label:'Total Orders', value:orders.length, note:'All visible demo orders', icon:ShoppingBag },
    { label:'Pending Fulfillment', value:pending, note:'Draft, confirmed and packed', icon:Clock3 },
    { label:'Delivered Orders', value:delivered, note:'Successfully fulfilled', icon:CheckCircle2 },
    { label:'Outstanding COD', value:outstandingCod, note:'Remaining collection amount', icon:Banknote, currency:true },
  ]
  return <section className="orders-stats" aria-label="Order summary">{stats.map((stat,index) => { const Icon=stat.icon; return <motion.article key={stat.label} className="order-stat-card" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.28,delay:index*.055}}><div><p>{stat.label}</p><strong><AnimatedCounter value={stat.value} formatter={stat.currency ? (value)=>formatCurrency(Math.round(value),true) : undefined} /></strong><span>{stat.note}</span></div><i><Icon /></i></motion.article> })}</section>
}

export default OrdersStats
