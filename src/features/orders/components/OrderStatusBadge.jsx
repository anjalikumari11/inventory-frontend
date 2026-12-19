import { orderStatusMeta, paymentStatusMeta } from '../data/ordersDemoData'

function OrderStatusBadge({ value, type = 'order' }) {
  const meta = (type === 'payment' ? paymentStatusMeta : orderStatusMeta)[value] ?? { label:value, tone:'neutral' }
  return <span className={`order-badge order-badge--${meta.tone}`}>{meta.label}</span>
}

export default OrderStatusBadge
