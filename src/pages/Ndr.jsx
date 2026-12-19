import OrderExceptionList from '../features/orders/components/OrderExceptionList'

function Ndr() {
  return <OrderExceptionList title="NDR exceptions" eyebrow="Logistics / NDR" description="Courier delivery exceptions requiring review or reattempt." statuses={['Customer unavailable','Not contactable','Delivery delayed','On hold','Reattempt requested','Lost · review']} />
}

export default Ndr
