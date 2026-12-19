import { Eye, RefreshCw, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useOrders } from '../hooks/useOrders'

function OrderExceptionList({ title, eyebrow, description, statuses }) {
  const [search,setSearch]=useState('')
  const query=useOrders()
  const rows=useMemo(()=>(query.data??[]).filter((order)=>statuses.includes(order.originalStatus)).filter((order)=>`${order.id} ${order.customer.name} ${order.customer.phone} ${order.awb||''}`.toLowerCase().includes(search.toLowerCase())),[query.data,search,statuses])
  return <main className="api-page"><header className="api-page-header"><div><p>{eyebrow}</p><h1>{title}</h1><span>{description}</span></div><button className="api-button" onClick={()=>query.refetch()} disabled={query.isFetching}><RefreshCw/> Refresh</button></header><div className="api-toolbar"><Search/><input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Search order, customer, mobile or AWB…"/></div>{query.isLoading?<div className="api-state">Loading orders…</div>:query.isError?<div className="api-state"><div><h2>Orders unavailable</h2><p>{query.error?.userMessage}</p><button className="api-button" onClick={()=>query.refetch()}>Retry</button></div></div>:<div className="api-table-shell"><div className="api-table-scroll"><table className="api-table"><thead><tr><th>Order</th><th>Customer</th><th>AWB</th><th>Destination</th><th>Status</th><th>Action</th></tr></thead><tbody>{rows.map((order)=><tr key={order.id}><td><strong>{order.id}</strong><small>{new Date(order.createdAt).toLocaleString('en-IN')}</small></td><td><strong>{order.customer.name}</strong><small>{order.customer.phone}</small></td><td>{order.awb||'Not booked'}</td><td>{order.customer.address}</td><td><span className="api-badge">{order.originalStatus}</span></td><td><Link className="api-button" to={`/orders/${order.id}`}><Eye/> Review</Link></td></tr>)}</tbody></table></div>{!rows.length&&<div className="api-state">No matching orders in these backend statuses.</div>}</div>}</main>
}
export default OrderExceptionList
