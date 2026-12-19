import { Download, Plus, RefreshCw } from 'lucide-react'

function CustomerHeader({ onRefresh, isFetching }) {
  return <header className="customers-header"><div><p>Management / Customers</p><h1>Customers</h1><span>Customer profiles derived from saved orders.</span></div><div><button type="button" className="customers-icon-button" title="Refresh customers" aria-label="Refresh customers" onClick={onRefresh} disabled={isFetching}><RefreshCw /></button><button type="button" className="customers-secondary-button" disabled title="Use the reports page for documented exports"><Download /> Export</button><button type="button" className="customers-primary-button" disabled title="The API does not define customer CRUD"><Plus /> Add Customer</button></div></header>
}

export default CustomerHeader
