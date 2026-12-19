import { motion } from 'motion/react'

const tabs = [
  { key:'all', label:'All Orders' }, { key:'pending', label:'Pending' }, { key:'transit', label:'In Transit' },
  { key:'delivered', label:'Delivered' }, { key:'exceptions', label:'Exceptions' }, { key:'cancelled', label:'Cancelled' },
]

function countForTab(orders,key) {
  if (key==='all') return orders.length
  if (key==='pending') return orders.filter((order)=>['draft','confirmed','packed'].includes(order.status)).length
  if (key==='transit') return orders.filter((order)=>['in_transit','out_for_delivery'].includes(order.status)).length
  if (key==='exceptions') return orders.filter((order)=>['ndr','rto'].includes(order.status)).length
  return orders.filter((order)=>order.status===key).length
}

function OrdersTabs({ value, onChange, orders }) {
  return <nav className="orders-tabs" aria-label="Order status groups">{tabs.map((tab)=><button type="button" key={tab.key} onClick={()=>onChange(tab.key)} aria-current={value===tab.key?'page':undefined}>{value===tab.key&&<motion.span layoutId="order-tab" className="orders-tab-underline" />}<span>{tab.label}<small>{countForTab(orders,tab.key)}</small></span></button>)}</nav>
}

export default OrdersTabs
