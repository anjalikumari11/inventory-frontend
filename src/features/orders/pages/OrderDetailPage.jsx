import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, CheckCircle2, Clipboard, Download, PackageCheck, RefreshCw, Truck, XCircle } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useParams } from 'react-router-dom'
import { ordersApi } from '../../../api/orders.api'
import { shadowfaxApi } from '../../../api/shadowfax.api'
import { formatPaise } from '../../../utils/currency'
import { downloadBlob, previewBlob } from '../../../utils/download'
import { orderKeys, useRawOrder } from '../hooks/useOrders'
import OrderPaymentsPanel from '../components/OrderPaymentsPanel'
import ReturnInspectionPanel from '../components/ReturnInspectionPanel'
import '../styles/orders.css'

const valueFrom = (object, keys, fallback = '—') => {
  for (const key of keys) if (object?.[key] !== undefined && object?.[key] !== null && object?.[key] !== '') return object[key]
  return fallback
}

const safeJson = (value) => JSON.stringify(value, null, 2)
const serviceabilityPassed = (result) => {
  if (!result || typeof result !== 'object') return false
  if (result.serviceable === true || result.available === true || result.success === true) return true
  const checks = ['pickup','delivery','return'].map((key) => result[key]).filter((value) => value !== undefined)
  return checks.length > 0 && checks.every((value) => value === true || value?.serviceable === true || value?.available === true)
}

function OrderDetailPage() {
  const { orderId } = useParams()
  const queryClient = useQueryClient()
  const { data: order, isLoading, isError, error, refetch, isFetching } = useRawOrder(orderId)
  const [serviceResult, setServiceResult] = useState(null)
  const [weight, setWeight] = useState('0.5')
  const [expected, setExpected] = useState('')
  const [eway, setEway] = useState('')
  const [gstin, setGstin] = useState('')

  const refreshOrder = async () => {
    await queryClient.invalidateQueries({ queryKey: orderKeys.all })
    await refetch()
  }
  const action = useMutation({
    mutationFn: async ({ type, payload }) => {
      if (type === 'confirm') return ordersApi.confirm(orderId)
      if (type === 'cancel') return ordersApi.cancel(orderId)
      if (type === 'service') return shadowfaxApi.checkServiceability(orderId)
      if (type === 'book') return shadowfaxApi.book(orderId, payload)
      if (type === 'sync') return shadowfaxApi.sync(orderId, payload)
      if (type === 'cancel-shipment') return shadowfaxApi.requestCancellation(orderId)
      throw new Error('Unsupported order action')
    },
    onSuccess: async (data, variables) => {
      if (variables.type === 'service') setServiceResult(data)
      toast.success(variables.success)
      await refreshOrder()
    },
    onError: (mutationError) => toast.error(mutationError.userMessage || mutationError.message || 'Operation failed'),
  })

  const run = (type, success, payload) => action.mutate({ type, success, payload })
  const bookShipment = () => {
    const numericWeight = Number(weight)
    const numericExpected = Number(expected)
    if (!(numericWeight > 0) || !Number.isInteger(numericExpected) || numericExpected < 0) return toast.error('Enter a positive weight and verified balance in integer paise.')
    if (!window.confirm('Book one real shipment using the latest backend order balance? This request will not be retried automatically.')) return
    const payload = { weight: numericWeight, expected: numericExpected }
    if (eway.trim()) payload.eway = eway.trim()
    if (gstin.trim()) payload.gstin = gstin.trim()
    run('book', 'Shipment booked', payload)
  }
  const getLabel = async (download) => {
    try {
      const response = await shadowfaxApi.label(orderId, download)
      if (download) downloadBlob(response.data, `${orderId}-shipping-label.pdf`)
      else previewBlob(response.data)
    } catch (labelError) { toast.error(labelError.userMessage || 'Label is not available') }
  }
  const copyAwb = async () => {
    const awb = valueFrom(order, ['awb', 'awbNumber', 'trackingNumber'], '')
    if (!awb) return
    await navigator.clipboard.writeText(String(awb))
    toast.success('AWB copied')
  }

  if (isLoading) return <main className="orders-page order-detail-page"><div className="orders-empty"><p>Loading the latest order…</p></div></main>
  if (isError) return <main className="orders-page order-detail-page"><div className="orders-empty"><h3>Order unavailable</h3><p>{error?.userMessage}</p><button className="orders-secondary-button" onClick={() => refetch()}>Retry</button></div></main>

  const awb = valueFrom(order, ['awb', 'awbNumber', 'trackingNumber'], '')
  const customer = order.customer || {}
  return (
    <main className="orders-page order-detail-page">
      <header className="order-form-header">
        <Link to="/orders"><ArrowLeft /></Link>
        <div><p>ORDERS / DETAIL</p><h1>{order.id || orderId}</h1><span>Live backend order, payment and courier state.</span></div>
        <button className="orders-icon-button" onClick={() => refetch()} disabled={isFetching} aria-label="Refresh order"><RefreshCw /></button>
      </header>

      <section className="order-detail-grid">
        <article className="order-detail-card"><span>Status</span><strong>{order.status || 'Unknown'}</strong><small>Backend lifecycle status</small></article>
        <article className="order-detail-card"><span>Order total</span><strong>{formatPaise(Number(order.total || 0))}</strong><small>Authoritative amount in paise</small></article>
        <article className="order-detail-card"><span>Customer</span><strong>{valueFrom(customer, ['name'], valueFrom(order, ['customerName']))}</strong><small>{valueFrom(customer, ['mobile'], valueFrom(order, ['mobile']))}</small></article>
        <article className="order-detail-card"><span>AWB</span><strong>{awb || 'Not booked'}</strong>{awb && <button type="button" onClick={copyAwb}><Clipboard /> Copy</button>}</article>
      </section>

      <div className="order-detail-columns">
        <section className="order-detail-panel">
          <header><div><h2>Order operations</h2><p>Every mutation waits for backend confirmation.</p></div></header>
          <div className="order-operation-buttons">
            <button onClick={() => run('confirm', 'Order confirmed')} disabled={action.isPending || order.status !== 'Draft'}><CheckCircle2 /> Confirm order</button>
            <button onClick={() => run('service', 'Serviceability refreshed')} disabled={action.isPending}><Truck /> Check serviceability</button>
            <button onClick={() => run('sync', 'Tracking synchronized', awb ? { awb } : {})} disabled={action.isPending}><RefreshCw /> Sync tracking</button>
            <button onClick={() => getLabel(false)} disabled={!awb}><PackageCheck /> Preview label</button>
            <button onClick={() => getLabel(true)} disabled={!awb}><Download /> Download label</button>
            <button className="danger" onClick={() => window.confirm('Request shipment cancellation? The status changes only after backend confirmation.') && run('cancel-shipment', 'Cancellation requested')} disabled={action.isPending || !awb}><XCircle /> Request shipment cancellation</button>
            <button className="danger" onClick={() => window.confirm('Cancel this order?') && run('cancel', 'Order cancelled')} disabled={action.isPending || !['Draft', 'Confirmed', 'Stock shortage'].includes(order.status)}><XCircle /> Cancel order</button>
          </div>
          {serviceResult && <div className="order-service-result"><strong>Latest serviceability response</strong><pre>{safeJson(serviceResult)}</pre></div>}
        </section>

        <section className="order-detail-panel">
          <header><div><h2>Book Shadowfax shipment</h2><p>Fetches the latest order after booking. Ambiguous requests are never retried.</p></div></header>
          <div className="order-book-form">
            <label>Package weight (kg)<input type="number" min="0.01" step="0.01" value={weight} onChange={(event) => setWeight(event.target.value)} /></label>
            <label>Verified remaining balance (paise)<input type="number" min="0" step="1" value={expected} onChange={(event) => setExpected(event.target.value)} placeholder="e.g. 199900" /></label>
            <label>E-way bill (optional)<input value={eway} onChange={(event) => setEway(event.target.value)} /></label>
            <label>GSTIN (optional)<input value={gstin} onChange={(event) => setGstin(event.target.value)} /></label>
            <p>The amount must be copied from the latest verified backend balance. The frontend does not infer it from unverified payments.</p>
            <button className="orders-primary-button" onClick={bookShipment} disabled={action.isPending || Boolean(awb) || !serviceabilityPassed(serviceResult)}>Book shipment</button>
            {!serviceabilityPassed(serviceResult)&&<p>Run serviceability first. Booking unlocks only after an explicit positive backend result.</p>}
          </div>
        </section>
      </div>

      <OrderPaymentsPanel orderId={orderId} payments={Array.isArray(order.payments)?order.payments:[]} />
      {order.status==='Return awaiting receipt'&&<ReturnInspectionPanel orderId={orderId} items={Array.isArray(order.items)?order.items:[]} />}

      <section className="order-detail-panel order-raw-section">
        <header><div><h2>Saved order record</h2><p>All additional documented backend fields remain visible without guessing their meaning.</p></div></header>
        <pre>{safeJson(order)}</pre>
      </section>
    </main>
  )
}

export default OrderDetailPage
