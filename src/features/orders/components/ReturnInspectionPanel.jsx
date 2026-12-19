import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { ordersApi } from '../../../api/orders.api'
import { orderKeys } from '../hooks/useOrders'

function ReturnInspectionPanel({ orderId, items }) {
  const queryClient=useQueryClient()
  const lines=items.map((item)=>({sku:String(item.sku??item.product?.sku??item.product?.id??''),qty:Number(item.qty??item.quantity??0)})).filter((item)=>item.sku)
  const [values,setValues]=useState(()=>Object.fromEntries(lines.map((item)=>[item.sku,{good:0,bad:0,missing:item.qty}])))
  const mutation=useMutation({mutationFn:(payload)=>ordersApi.inspect(orderId,payload),onSuccess:async()=>{toast.success('Physical return inspection saved');await queryClient.invalidateQueries({queryKey:orderKeys.all})},onError:(error)=>toast.error(error.userMessage||'Inspection failed')})
  const change=(sku,key,value)=>setValues((current)=>({...current,[sku]:{...current[sku],[key]:Math.max(0,Number(value)||0)}}))
  const submit=(event)=>{event.preventDefault();const valid=lines.every((line)=>{const value=values[line.sku];return ['good','bad','missing'].every((key)=>Number.isInteger(value[key]))&&value.good+value.bad+value.missing===line.qty});if(!valid)return toast.error('Good, damaged and missing quantities must be whole numbers totaling each returned order quantity.');if(!window.confirm('Confirm that this courier return was physically received and inspected?'))return;mutation.mutate({received:true,items:values})}
  return <section className="order-detail-panel order-payments-panel"><header><div><h2>Physical RTO inspection</h2><p>Use only after the parcel physically reaches the warehouse.</p></div></header><form onSubmit={submit}><div className="return-inspection-table"><div className="return-inspection-head"><span>SKU</span><span>Ordered</span><span>Good</span><span>Damaged</span><span>Missing</span></div>{lines.map((line)=><div className="return-inspection-row" key={line.sku}><strong>{line.sku}</strong><span>{line.qty}</span>{['good','bad','missing'].map((key)=><input key={key} type="number" min="0" step="1" value={values[line.sku]?.[key]??0} onChange={(event)=>change(line.sku,key,event.target.value)} aria-label={`${line.sku} ${key}`} />)}</div>)}</div><button className="orders-primary-button" type="submit" disabled={mutation.isPending||!lines.length}>{mutation.isPending?'Saving inspection…':'Confirm physical inspection'}</button></form></section>
}
export default ReturnInspectionPanel
