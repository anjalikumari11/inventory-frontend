import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Clipboard, Download, Eye, RefreshCw, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { shadowfaxApi } from '../api/shadowfax.api'
import { orderKeys, useOrders } from '../features/orders/hooks/useOrders'
import { downloadBlob } from '../utils/download'

function Shipments() {
  const [search, setSearch] = useState('')
  const { data: orders = [], isLoading, isError, error, refetch, isFetching } = useOrders()
  const queryClient = useQueryClient()
  const shipments = useMemo(() => orders.filter((order) => order.awb || !['draft', 'cancelled'].includes(order.status)).filter((order) => `${order.id} ${order.customer.name} ${order.customer.phone} ${order.awb || ''}`.toLowerCase().includes(search.toLowerCase())), [orders, search])
  const sync = useMutation({ mutationFn: ({ id, awb }) => shadowfaxApi.sync(id, awb ? { awb } : {}), onSuccess: async () => { toast.success('Tracking synchronized'); await queryClient.invalidateQueries({ queryKey: orderKeys.all }) }, onError: (mutationError) => toast.error(mutationError.userMessage || 'Tracking sync failed') })
  const label = async (order) => { try { const response = await shadowfaxApi.label(order.id, true); downloadBlob(response.data, `${order.id}-shipping-label.pdf`) } catch (labelError) { toast.error(labelError.userMessage || 'Label unavailable') } }
  const copy = async (awb) => { await navigator.clipboard.writeText(awb); toast.success('AWB copied') }
  return <main className="api-page"><header className="api-page-header"><div><p>Logistics / Shipments</p><h1>Shipment management</h1><span>Saved courier data and tracking from the Ayudravya API.</span></div><div className="api-page-actions"><button className="api-button" onClick={() => refetch()} disabled={isFetching}><RefreshCw/> Refresh</button></div></header><div className="api-toolbar"><Search/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search order, customer, mobile or AWB…"/></div>{isLoading ? <div className="api-state">Loading shipments…</div> : isError ? <div className="api-state"><div><h2>Shipments unavailable</h2><p>{error?.userMessage}</p><button className="api-button" onClick={() => refetch()}>Retry</button></div></div> : <div className="api-table-shell"><div className="api-table-scroll"><table className="api-table"><thead><tr><th>Order</th><th>Customer</th><th>AWB</th><th>Destination</th><th>COD</th><th>Status</th><th>Actions</th></tr></thead><tbody>{shipments.map((order)=><tr key={order.id}><td><strong>{order.id}</strong></td><td><strong>{order.customer.name}</strong><small>{order.customer.phone}</small></td><td><strong>{order.awb || 'Not booked'}</strong>{order.awb&&<button className="api-button" onClick={()=>copy(order.awb)} aria-label="Copy AWB"><Clipboard/></button>}</td><td>{order.customer.address}</td><td>₹{order.cod.toLocaleString('en-IN')}</td><td><span className="api-badge">{order.originalStatus}</span><small>{order.tracking}</small></td><td><div className="api-inline-actions"><Link className="api-button" to={`/orders/${order.id}`}><Eye/> View</Link><button className="api-button" onClick={()=>sync.mutate({id:order.id,awb:order.awb})} disabled={sync.isPending}><RefreshCw/> Sync</button><button className="api-button" onClick={()=>label(order)} disabled={!order.awb}><Download/> Label</button></div></td></tr>)}</tbody></table></div>{!shipments.length&&<div className="api-state">No matching saved shipments.</div>}</div>}</main>
}
export default Shipments
