import { motion } from 'motion/react'

const tabs=[{key:'all',label:'All Customers'},{key:'new',label:'New Customers'},{key:'repeat',label:'Repeat Customers'},{key:'inactive',label:'Inactive Customers'}]

function CustomerTabs({ value, onChange, customers }) {
  return <nav className="customer-tabs" aria-label="Customer groups">{tabs.map((tab)=>{const count=tab.key==='all'?customers.length:customers.filter((customer)=>customer.type===tab.key).length;return <button key={tab.key} type="button" onClick={()=>onChange(tab.key)} aria-current={value===tab.key?'page':undefined}>{value===tab.key&&<motion.i layoutId="customer-tab"/>}<span>{tab.label}<small>{count}</small></span></button>})}</nav>
}

export default CustomerTabs
