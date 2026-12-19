import { motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Banknote, PackageCheck, ShoppingBag, WalletCards } from 'lucide-react'
import AnimatedCounter from '../../../components/ui/AnimatedCounter'
import { formatCurrency } from '../../../utils/formatCurrency'
import CustomerAddresses from '../components/CustomerAddresses'
import CustomerOrderHistory from '../components/CustomerOrderHistory'
import CustomerOverview from '../components/CustomerOverview'
import CustomerPaymentHistory from '../components/CustomerPaymentHistory'
import CustomerProfileHeader from '../components/CustomerProfileHeader'
import CustomerProfileTabs from '../components/CustomerProfileTabs'
import CustomerTimeline from '../components/CustomerTimeline'
import { useOrders } from '../../orders/hooks/useOrders'
import { deriveCustomers } from '../utils/deriveCustomers'
import '../styles/customers.css'

function CustomerDetailsPage() {
  const { id }=useParams();const ordersQuery=useOrders();const customers=useMemo(()=>deriveCustomers(ordersQuery.data??[]),[ordersQuery.data]);const customer=customers.find((item)=>item.id===id)
  const [tab,setTab]=useState('overview')
  if(ordersQuery.isLoading)return <main className="customers-page customer-not-found"><p>Loading customer history…</p></main>
  if(!customer)return <main className="customers-page customer-not-found"><h1>Customer not found</h1><p>No supported order response maps to this customer.</p><Link to="/customers">Return to customers</Link></main>
  const stats=[{label:'Total Orders',value:customer.totalOrders,icon:ShoppingBag},{label:'Total Spent',value:customer.totalSpent,icon:WalletCards,currency:true},{label:'Delivered Orders',value:customer.deliveredOrders,icon:PackageCheck},{label:'Outstanding COD',value:customer.outstandingCod,icon:Banknote,currency:true}]
  return <motion.main className="customers-page customer-profile-page" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}><CustomerProfileHeader customer={customer}/><div className="customers-demo-notice"><i/>Live profile derived from {customer.totalOrders} order record{customer.totalOrders===1?'':'s'}.</div><section className="customer-profile-stats">{stats.map((stat)=>{const Icon=stat.icon;return <article key={stat.label}><i><Icon/></i><span><small>{stat.label}</small><strong><AnimatedCounter value={stat.value} formatter={stat.currency?(value)=>formatCurrency(Math.round(value),true):undefined}/></strong></span></article>})}</section><CustomerProfileTabs value={tab} onChange={setTab}/><motion.div key={tab} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:.2}}>{tab==='overview'&&<CustomerOverview customer={customer}/>} {tab==='orders'&&<CustomerOrderHistory customer={customer}/>} {tab==='addresses'&&<CustomerAddresses customer={customer}/>} {tab==='payments'&&<CustomerPaymentHistory customer={customer}/>} {tab==='activity'&&<CustomerTimeline customer={customer}/>}</motion.div></motion.main>
}

export default CustomerDetailsPage
