import { Copy, Eye, MoreHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../../utils/formatCurrency'
import { formatCustomerDate, getInitials } from '../utils/customerHelpers'
import CustomerTypeBadge from './CustomerTypeBadge'

function CustomerTable({ customers }) {
  if(!customers.length)return <div className="customers-empty"><h3>No matching customers</h3><p>Try changing the search, customer group or advanced filters.</p></div>
  return <div className="customers-table-wrap"><table className="customers-table"><thead><tr><th>Customer</th><th>Contact</th><th>Location</th><th className="numeric">Orders</th><th className="numeric">Total Spent</th><th>Last Order</th><th>Customer Type</th><th>Actions</th></tr></thead><tbody>{customers.map((customer)=><tr key={customer.id}><td><div className="customer-identity"><i>{getInitials(customer.name)}</i><span><strong>{customer.name}</strong><small>{customer.id}</small></span></div></td><td><strong>{customer.phone}</strong><small>{customer.email}</small></td><td><strong>{customer.city}</strong><small>{customer.state}</small></td><td className="numeric"><strong>{customer.totalOrders}</strong><small>{customer.deliveredOrders} delivered</small></td><td className="numeric"><strong>{formatCurrency(customer.totalSpent)}</strong><small>Delivered value</small></td><td><strong>{formatCustomerDate(customer.lastOrderAt)}</strong><small>Asia/Kolkata</small></td><td><CustomerTypeBadge value={customer.type}/></td><td><div className="customer-row-actions"><Link to={`/customers/${customer.id}`} aria-label={`View ${customer.name}`}><Eye/></Link><button type="button" disabled aria-label={`Copy phone for ${customer.name}`} title="Clipboard action unavailable"><Copy/></button><button type="button" disabled aria-label={`More actions for ${customer.name}`} title="Backend permissions unavailable"><MoreHorizontal/></button></div></td></tr>)}</tbody></table></div>
}

export default CustomerTable
