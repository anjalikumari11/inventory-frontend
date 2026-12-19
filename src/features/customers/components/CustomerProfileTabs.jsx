import { motion } from 'motion/react'

const tabs=[['overview','Overview'],['orders','Order History'],['addresses','Addresses'],['payments','Payments'],['activity','Activity']]

function CustomerProfileTabs({ value, onChange }) {
  return <nav className="customer-profile-tabs" aria-label="Customer profile sections">{tabs.map(([key,label])=><button type="button" key={key} onClick={()=>onChange(key)} aria-current={value===key?'page':undefined}>{value===key&&<motion.i layoutId="profile-tab"/>}{label}</button>)}</nav>
}

export default CustomerProfileTabs
