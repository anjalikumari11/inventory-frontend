import { RefreshCcw, TrendingUp, UserPlus, UsersRound } from 'lucide-react'
import { motion } from 'motion/react'
import AnimatedCounter from '../../../components/ui/AnimatedCounter'

function CustomerStats({ customers }) {
  const repeat = customers.filter((customer) => customer.type === 'repeat').length
  const currentMonth = customers.filter((customer) => customer.createdAt.startsWith('2026-12')).length
  const stats = [
    { label:'Total Customers', value:customers.length, note:'Visible demo population', icon:UsersRound },
    { label:'New Customers', value:currentMonth, note:'Created this month', icon:UserPlus },
    { label:'Repeat Customers', value:repeat, note:'Two or more delivered orders', icon:RefreshCcw },
    { label:'Repeat Customer Rate', value:customers.length ? repeat / customers.length * 100 : 0, note:'Visible demo population', icon:TrendingUp, percent:true },
  ]
  return <section className="customers-stats" aria-label="Customer summary">{stats.map((stat,index)=>{const Icon=stat.icon;return <motion.article key={stat.label} className="customer-stat-card" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.3,delay:index*.055}}><div><p>{stat.label}</p><strong><AnimatedCounter value={stat.value} formatter={stat.percent?(value)=>`${Math.round(value)}%`:undefined}/></strong><span>{stat.note}</span></div><i><Icon /></i></motion.article>})}</section>
}

export default CustomerStats
