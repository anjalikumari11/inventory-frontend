import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import CustomerAnalytics from '../components/CustomerAnalytics'
import CustomerFiltersDrawer from '../components/CustomerFiltersDrawer'
import CustomerHeader from '../components/CustomerHeader'
import CustomerPagination from '../components/CustomerPagination'
import CustomerStats from '../components/CustomerStats'
import CustomerTable from '../components/CustomerTable'
import CustomerTabs from '../components/CustomerTabs'
import CustomerToolbar from '../components/CustomerToolbar'
import { useOrders } from '../../orders/hooks/useOrders'
import { customerGrowthFromOrders, deriveCustomers } from '../utils/deriveCustomers'
import '../styles/customers.css'

const emptyFilters={state:'',city:'',minOrders:'',payment:''}

function CustomersPage() {
  const [tab,setTab]=useState('all')
  const [search,setSearch]=useState('')
  const [query,setQuery]=useState('')
  const [filters,setFilters]=useState(emptyFilters)
  const [filtersOpen,setFiltersOpen]=useState(false)
  const [analyticsOpen,setAnalyticsOpen]=useState(false)
  const [page,setPage]=useState(1)
  const [pageSize,setPageSize]=useState(5)

  useEffect(()=>{const timeout=window.setTimeout(()=>{setQuery(search.trim().toLowerCase());setPage(1)},250);return()=>window.clearTimeout(timeout)},[search])
  const ordersQuery=useOrders()
  const customers=useMemo(()=>deriveCustomers(ordersQuery.data??[]),[ordersQuery.data])
  const growthData=useMemo(()=>customerGrowthFromOrders(ordersQuery.data??[]),[ordersQuery.data])
  const filtered=useMemo(()=>customers.filter((customer)=>{
    const text=[customer.id,customer.name,customer.phone,customer.email,customer.city,customer.state].join(' ').toLowerCase()
    const tabMatch=tab==='all'||customer.type===tab
    const stateMatch=!filters.state||customer.state===filters.state
    const cityMatch=!filters.city||customer.city.toLowerCase().includes(filters.city.toLowerCase())
    const ordersMatch=!filters.minOrders||customer.totalOrders>=Number(filters.minOrders)
    const paymentMatch=!filters.payment||(filters.payment==='outstanding'?customer.outstandingCod>0:customer.outstandingCod===0)
    return tabMatch&&(!query||text.includes(query))&&stateMatch&&cityMatch&&ordersMatch&&paymentMatch
  }),[customers,filters,query,tab])
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));const safePage=Math.min(page,pages);const visible=filtered.slice((safePage-1)*pageSize,safePage*pageSize)
  const chips=[filters.state&&{key:'state',label:`State: ${filters.state}`},filters.city&&{key:'city',label:`City: ${filters.city}`},filters.minOrders&&{key:'minOrders',label:`Orders: ${filters.minOrders}+`},filters.payment&&{key:'payment',label:filters.payment==='outstanding'?'Outstanding COD':'No outstanding COD'}].filter(Boolean)
  const removeChip=(key)=>{setFilters((current)=>({...current,[key]:''}));setPage(1)}
  return <motion.main className="customers-page" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.38}}><CustomerHeader onRefresh={()=>ordersQuery.refetch()} isFetching={ordersQuery.isFetching}/><div className="customers-demo-notice"><i/>{ordersQuery.isError?(ordersQuery.error?.userMessage||'Customer data unavailable'):'Live customer directory derived from order records · Customer CRUD is not exposed by the API.'}</div><CustomerStats customers={customers}/><CustomerAnalytics open={analyticsOpen} onToggle={()=>setAnalyticsOpen((current)=>!current)} customers={customers} growthData={growthData}/><section className="customers-workspace"><CustomerTabs value={tab} onChange={(value)=>{setTab(value);setPage(1)}} customers={customers}/><CustomerToolbar search={search} onSearch={setSearch} chips={chips} onRemoveChip={removeChip} onFilters={()=>setFiltersOpen(true)}/>{ordersQuery.isLoading?<div className="customers-empty"><p>Loading customers from orders…</p></div>:<CustomerTable customers={visible}/>}<CustomerPagination page={safePage} pages={pages} total={filtered.length} from={filtered.length?(safePage-1)*pageSize+1:0} to={Math.min(safePage*pageSize,filtered.length)} pageSize={pageSize} onPage={setPage} onPageSize={(size)=>{setPageSize(size);setPage(1)}}/></section><AnimatePresence>{filtersOpen&&<CustomerFiltersDrawer value={filters} onApply={(value)=>{setFilters(value);setPage(1)}} onClose={()=>setFiltersOpen(false)}/>}</AnimatePresence></motion.main>
}

export default CustomersPage
