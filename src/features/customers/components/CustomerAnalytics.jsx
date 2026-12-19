import { ChevronDown, TrendingUp } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import CustomerDistributionChart from '../charts/CustomerDistributionChart'
import CustomerGrowthChart from '../charts/CustomerGrowthChart'

function CustomerAnalytics({ open, onToggle, customers, growthData }) {
  return <section className="customer-analytics-section"><div className="customer-section-heading"><div><p>INSIGHTS</p><h2>Customer analytics</h2></div><button type="button" onClick={onToggle}>{open?'Hide':'Show'} Analytics <ChevronDown className={open?'rotate-180':''}/></button></div><AnimatePresence initial={false}>{open&&<motion.div className="customer-analytics" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} transition={{duration:.28}}><article className="customer-analytics-card"><header><div><i><TrendingUp/></i><span><strong>Customer Growth</strong><small>Unique order customers · six months</small></span></div><select disabled aria-label="Customer growth range"><option>Last 6 months</option></select></header><CustomerGrowthChart data={growthData}/></article><article className="customer-analytics-card"><header><div><span><strong>Customer Distribution</strong><small>Repeat and other customers</small></span></div></header><CustomerDistributionChart customers={customers}/></article></motion.div>}</AnimatePresence></section>
}

export default CustomerAnalytics
