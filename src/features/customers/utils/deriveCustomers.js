export function deriveCustomers(orders) {
  const grouped = new Map()
  orders.forEach((order) => {
    const phone = order.customer.phone || 'unknown'
    const current = grouped.get(phone) || { orders: [], customer: order.customer }
    current.orders.push(order)
    if (order.createdAt > (current.lastOrderAt || '')) current.customer = order.customer
    current.lastOrderAt = current.lastOrderAt > order.createdAt ? current.lastOrderAt : order.createdAt
    grouped.set(phone, current)
  })
  return Array.from(grouped, ([phone, entry]) => {
    const delivered = entry.orders.filter((order) => order.status === 'delivered')
    const totalSpent = delivered.reduce((sum, order) => sum + order.total, 0)
    const outstandingCod = entry.orders.filter((order) => !['delivered', 'cancelled'].includes(order.status)).reduce((sum, order) => sum + order.cod, 0)
    const type = entry.orders.length >= 3 ? 'repeat' : totalSpent >= 10000 ? 'high_value' : entry.orders.length === 1 ? 'new' : 'repeat'
    return {
      id: `CUS-${phone}`,
      name: entry.customer.name,
      phone,
      email: entry.customer.email || 'Not provided',
      city: entry.customer.city || '—',
      state: entry.customer.state || '—',
      pinCode: entry.customer.pinCode || '',
      address: entry.customer.address,
      createdAt: entry.orders.reduce((oldest, order) => order.createdAt < oldest ? order.createdAt : oldest, entry.orders[0]?.createdAt || ''),
      type,
      orders: entry.orders,
      totalOrders: entry.orders.length,
      deliveredOrders: delivered.length,
      totalSpent,
      outstandingCod,
      lastOrderAt: entry.lastOrderAt,
      defaultAddress: { id: `ADDR-${phone}`, label: 'Saved order address', recipient: entry.customer.name, phone, line1: entry.customer.line1 || entry.customer.address, line2: '', city: entry.customer.city, state: entry.customer.state, pinCode: entry.customer.pinCode, country: 'India', isDefault: true },
    }
  })
}

export function customerGrowthFromOrders(orders) {
  const buckets = new Map()
  const seen = new Set()
  ;[...orders].sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt)).forEach((order) => {
    seen.add(order.customer.phone)
    const key = new Intl.DateTimeFormat('en-IN', { month:'short', year:'2-digit' }).format(new Date(order.createdAt))
    buckets.set(key, seen.size)
  })
  return Array.from(buckets, ([month, customers]) => ({ month, customers })).slice(-6)
}
