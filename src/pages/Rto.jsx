import OrderExceptionList from '../features/orders/components/OrderExceptionList'

function Rto() {
  return <OrderExceptionList title="Return to origin" eyebrow="Logistics / RTO" description="Courier returns remain unavailable until physical receipt and inspection." statuses={['Returning to origin','Returning to seller','Return awaiting receipt','Return inspected']} />
}

export default Rto
