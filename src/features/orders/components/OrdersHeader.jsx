import { Plus, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'

function OrdersHeader({ onRefresh, isFetching }) {
  return (
    <header className="orders-header">
      <div>
        <p>Management / Orders</p>
        <h1>Orders</h1>
        <span>Manage, track and fulfill your customer orders.</span>
      </div>
      <div className="orders-header-actions">
        <button type="button" className="orders-icon-button" onClick={onRefresh} disabled={isFetching} aria-label="Refresh orders" title="Refresh orders"><RefreshCw /></button>
        <Link className="orders-primary-button" to="/orders/new"><Plus /> Create Order</Link>
      </div>
    </header>
  )
}

export default OrdersHeader
