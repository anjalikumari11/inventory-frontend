import { ArrowRight, MapPin, PackageCheck, UserRound, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { formatCurrency } from '../../../utils/formatCurrency'
import OrderStatusBadge from './OrderStatusBadge'

function OrderDetailsDrawer({ order, onClose }) {
  const closeRef=useRef(null)
  useEffect(()=>{ if(!order)return undefined; const previous=document.activeElement; closeRef.current?.focus(); const handler=(event)=>{if(event.key==='Escape')onClose()}; document.addEventListener('keydown',handler); return()=>{document.removeEventListener('keydown',handler);previous?.focus()} },[order,onClose])
  if(!order)return null
  const timeline=['Order created','Payment recorded',order.awb?'Shipment booked':'Awaiting shipment',order.tracking]
  return <div className="order-drawer-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)onClose()}}><motion.aside initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{duration:.28}} className="order-drawer" role="dialog" aria-modal="true" aria-labelledby="order-drawer-title"><header><div><p>ORDER PREVIEW</p><h2 id="order-drawer-title">{order.id}</h2></div><button ref={closeRef} type="button" onClick={onClose} aria-label="Close order details"><X/></button></header><div className="order-drawer-status"><OrderStatusBadge value={order.status}/><span>{new Date(order.createdAt).toLocaleString('en-IN')}</span></div><section><h3><UserRound/> Customer</h3><strong>{order.customer.name}</strong><p>{order.customer.phone}</p><p className="order-address"><MapPin/>{order.customer.address}</p></section><section><h3><PackageCheck/> Ordered products</h3><div className="order-drawer-products">{order.items.map((item)=><article key={item.product.id}><img src={item.product.image} alt={item.product.name}/><div><strong>{item.product.name}</strong><span>{item.product.variant} · Qty {item.quantity}</span></div><b>{formatCurrency(item.price*item.quantity)}</b></article>)}</div></section><section><h3>Payment breakdown</h3><dl><div><dt>Order total</dt><dd>{formatCurrency(order.total)}</dd></div><div><dt>Booking amount paid</dt><dd>{formatCurrency(order.paid)}</dd></div><div><dt>Remaining COD</dt><dd>{formatCurrency(order.cod)}</dd></div><div><dt>Payment method</dt><dd>{order.paymentMethod}</dd></div></dl></section><section><h3>Shipment</h3><p>{order.awb??'Not Booked'}</p><span>{order.tracking}</span></section><section><h3>Order timeline</h3><ol className="order-timeline">{timeline.map((item,index)=><li key={`${item}-${index}`}><i/>{item}</li>)}</ol></section><footer><button type="button" disabled title="Full order route is not implemented">View Full Order <ArrowRight/></button></footer></motion.aside></div>
}

export default OrderDetailsDrawer
