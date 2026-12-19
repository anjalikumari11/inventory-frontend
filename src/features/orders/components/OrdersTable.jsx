import { Copy, Eye, MoreHorizontal } from 'lucide-react'
import { formatCurrency } from '../../../utils/formatCurrency'
import OrderStatusBadge from './OrderStatusBadge'

const formatDate = (value) => new Intl.DateTimeFormat('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(value))

function ProductStack({ items }) {
  const quantity=items.reduce((sum,item)=>sum+item.quantity,0)
  return <div className="order-products"><div>{items.slice(0,3).map((item,index)=><img key={item.product.id} src={item.product.image} alt={item.product.name} style={{zIndex:4-index}}/>)}{items.length>3&&<span>+{items.length-3}</span>}</div><p>{items.length} product{items.length===1?'':'s'}<small>{quantity} units</small></p></div>
}

function OrdersTable({ orders, onView }) {
  if (!orders.length) return <div className="orders-empty"><h3>No matching orders</h3><p>Try changing the search, status tab or filters.</p></div>
  return <div className="orders-table-wrap"><table className="orders-table"><thead><tr><th>Order</th><th>Customer</th><th>Products</th><th className="is-number">Total Amount</th><th>Payment</th><th>Order Status</th><th>Shipment</th><th>Actions</th></tr></thead><tbody>{orders.map((order)=><tr key={order.id} onDoubleClick={()=>onView(order)}><td><button type="button" className="order-id" onClick={()=>onView(order)}>{order.id}</button><small>{formatDate(order.createdAt)}</small></td><td><strong>{order.customer.name}</strong><small>{order.customer.phone}</small></td><td><ProductStack items={order.items}/></td><td className="order-total">{formatCurrency(order.total)}</td><td><OrderStatusBadge value={order.paymentStatus} type="payment"/><small>Paid: {formatCurrency(order.paid)}</small><small>COD: {formatCurrency(order.cod)}</small></td><td><OrderStatusBadge value={order.status}/></td><td><strong className="order-awb">{order.awb??'Not Booked'}{order.awb&&<button type="button" aria-label={`Copy AWB ${order.awb}`} disabled title="Clipboard action unavailable"><Copy/></button>}</strong><small>{order.tracking}</small></td><td><div className="order-row-actions"><button type="button" onClick={()=>onView(order)} aria-label={`View ${order.id}`}><Eye/></button><button type="button" disabled aria-label={`More actions for ${order.id}`} title="Backend permissions unavailable"><MoreHorizontal/></button></div></td></tr>)}</tbody></table></div>
}

export default OrdersTable
