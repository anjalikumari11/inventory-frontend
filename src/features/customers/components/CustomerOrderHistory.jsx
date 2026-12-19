import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../../utils/formatCurrency'
import OrderStatusBadge from '../../orders/components/OrderStatusBadge'
import { formatCustomerDate } from '../utils/customerHelpers'

function CustomerOrderHistory({ customer }) {
  return <section className="customer-profile-panel"><header><div><h2>Order history</h2><p>Orders associated with this demo customer.</p></div><input placeholder="Search order ID..." aria-label="Search customer orders" disabled/></header><div className="customer-orders-table-wrap"><table><thead><tr><th>Order</th><th>Products</th><th>Final Amount</th><th>Payment</th><th>Status</th><th>Shipment</th><th>Action</th></tr></thead><tbody>{customer.orders.map((order)=><tr key={order.id}><td><strong>{order.id}</strong><small>{formatCustomerDate(order.createdAt,true)}</small></td><td><div className="profile-order-products">{order.items.map((item)=><img key={item.product.id} src={item.product.image} alt={item.product.name}/>)}</div><small>{order.items.reduce((sum,item)=>sum+item.quantity,0)} units</small></td><td><strong>{formatCurrency(order.total)}</strong></td><td><OrderStatusBadge value={order.paymentStatus} type="payment"/><small>Paid {formatCurrency(order.paid)} · COD {formatCurrency(order.cod)}</small></td><td><OrderStatusBadge value={order.status}/></td><td><strong>{order.awb??'Not booked'}</strong><small>{order.tracking}</small></td><td><Link to="/orders" aria-label={`Open ${order.id} in orders`}><ExternalLink/></Link></td></tr>)}</tbody></table></div></section>
}

export default CustomerOrderHistory
