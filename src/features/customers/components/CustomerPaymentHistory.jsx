import { Banknote, CircleDollarSign, WalletCards } from 'lucide-react'
import { formatCurrency } from '../../../utils/formatCurrency'
import OrderStatusBadge from '../../orders/components/OrderStatusBadge'
import { formatCustomerDate } from '../utils/customerHelpers'

function CustomerPaymentHistory({ customer }) {
  const booking=customer.orders.reduce((sum,order)=>sum+order.paid,0)
  const assigned=customer.orders.reduce((sum,order)=>sum+order.cod,0)
  return <section className="customer-profile-panel"><header><div><h2>Payment history</h2><p>Booking payments and remaining collectible COD.</p></div></header><div className="customer-payment-stats"><article><WalletCards/><span><small>Verified booking payments</small><strong>{formatCurrency(booking)}</strong></span></article><article><CircleDollarSign/><span><small>COD assigned</small><strong>{formatCurrency(assigned)}</strong></span></article><article><Banknote/><span><small>Outstanding collectible COD</small><strong>{formatCurrency(customer.outstandingCod)}</strong></span></article></div><div className="customer-orders-table-wrap"><table><thead><tr><th>Order</th><th>Date</th><th>Method</th><th>Verified Paid</th><th>Remaining COD</th><th>Status</th></tr></thead><tbody>{customer.orders.map((order)=><tr key={order.id}><td><strong>{order.id}</strong></td><td>{formatCustomerDate(order.createdAt,true)}</td><td>{order.paymentMethod}</td><td><strong>{formatCurrency(order.paid)}</strong></td><td><strong>{formatCurrency(order.cod)}</strong></td><td><OrderStatusBadge value={order.paymentStatus} type="payment"/></td></tr>)}</tbody></table></div></section>
}

export default CustomerPaymentHistory
