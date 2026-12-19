import { ArrowLeft, Edit3, MoreHorizontal, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatCustomerDate, getInitials } from '../utils/customerHelpers'
import CustomerTypeBadge from './CustomerTypeBadge'

function CustomerProfileHeader({ customer }) {
  return <header className="customer-profile-header"><div className="customer-profile-title"><Link to="/customers" aria-label="Back to customers"><ArrowLeft/></Link><i>{getInitials(customer.name)}</i><span><small>{customer.id}</small><h1>{customer.name}</h1><div><CustomerTypeBadge value={customer.type}/><b>Customer since {formatCustomerDate(customer.createdAt)}</b></div></span></div><div className="customer-profile-actions"><button type="button" className="customers-secondary-button" disabled title="The API does not expose customer editing"><Edit3/> Edit Customer</button><Link className="customers-primary-button" to="/orders/new"><Plus/> Create Order</Link><button type="button" className="customers-icon-button" disabled aria-label="More customer actions"><MoreHorizontal/></button></div></header>
}

export default CustomerProfileHeader
