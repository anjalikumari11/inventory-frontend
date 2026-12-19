import { useQueries } from '@tanstack/react-query'
import { Banknote, PackageSearch, RotateCcw, Truck } from 'lucide-react'
import { inventoryApi } from '../../../api/inventory.api'
import { ordersApi } from '../../../api/orders.api'
import { reportsApi } from '../../../api/reports.api'
import { formatCurrency } from '../../../utils/formatCurrency'
import { paiseToRupees } from '../../../utils/currency'
import { normalizeOrder } from '../../orders/api/ordersAdapter'

const money=(value)=>Number.isInteger(value)?paiseToRupees(value):Number(value??0)
const dateLabel=(value)=>{const date=new Date(value);return Number.isNaN(date.getTime())?'Unknown':new Intl.DateTimeFormat('en-IN',{day:'2-digit',month:'short'}).format(date)}

export function useDashboardData(){
  const results=useQueries({queries:[
    {queryKey:['dashboard','state'],queryFn:({signal})=>reportsApi.state(signal),refetchInterval:60_000},
    {queryKey:['dashboard','reports'],queryFn:({signal})=>reportsApi.reports({},signal),refetchInterval:60_000},
    {queryKey:['dashboard','sales'],queryFn:({signal})=>reportsApi.sales({},signal),refetchInterval:60_000},
    {queryKey:['dashboard','orders'],queryFn:({signal})=>ordersApi.list({},signal),refetchInterval:60_000},
    {queryKey:['dashboard','inventory'],queryFn:({signal})=>inventoryApi.list({},signal),refetchInterval:60_000},
    {queryKey:['dashboard','movements'],queryFn:({signal})=>inventoryApi.movements({},signal),refetchInterval:60_000},
  ]})
  const [,reportsQuery,salesQuery,ordersQuery,inventoryQuery,movementsQuery]=results
  const orders=(Array.isArray(ordersQuery.data)?ordersQuery.data:[]).map(normalizeOrder)
  const inventory=Array.isArray(inventoryQuery.data)?inventoryQuery.data:[]
  const salesRows=Array.isArray(salesQuery.data)?salesQuery.data:[]
  const movements=Array.isArray(movementsQuery.data)?movementsQuery.data:[]
  const salesMap=new Map();salesRows.forEach((row)=>{const date=dateLabel(row.deliveryDate??row.deliveredAt??row.date??row.createdAt);const current=salesMap.get(date)??{date,revenue:0,orders:0};current.revenue+=money(row.total??row.amount??row.revenue);current.orders+=1;salesMap.set(date,current)})
  const movementMap=new Map();movements.forEach((row)=>{const date=dateLabel(row.date??row.createdAt??row.created_at);const current=movementMap.get(date)??{date,incoming:0,delivered:0,rto:0,damaged:0};const qty=Math.abs(Number(row.qty??row.quantity??0));const type=String(row.type??'').toLowerCase();if(type.includes('add'))current.incoming+=qty;else if(type.includes('damage'))current.damaged+=qty;else if(type.includes('return')||type.includes('rto'))current.rto+=qty;else if(type.includes('deliver')||type.includes('used'))current.delivered+=qty;movementMap.set(date,current)})
  const delivered=orders.filter((order)=>order.status==='delivered');const revenue=delivered.reduce((sum,order)=>sum+order.total,0);const totalStock=inventory.reduce((sum,row)=>sum+Number(row.stock??row.available??row.quantity??0),0)
  const metrics=[{label:'Total Revenue',value:formatCurrency(revenue,true),change:'Delivered sales',progress:Math.min(100,delivered.length?75:0)},{label:'Total Orders',value:orders.length.toLocaleString('en-IN'),change:`${delivered.length} delivered`,progress:Math.min(100,orders.length?delivered.length/orders.length*100:0)},{label:'Total Inventory',value:totalStock.toLocaleString('en-IN'),change:`${inventory.length} SKUs`,progress:Math.min(100,totalStock?85:0)}]
  const statuses=[['Delivered','delivered','#f5f5f5'],['In Transit','in_transit','#91b39a'],['Processing','confirmed','#a49bc8'],['RTO','rto','#d4b46c'],['Cancelled','cancelled','#d18b96']].map(([name,key,color])=>({name,value:orders.filter((order)=>order.status===key).length,color}))
  const products=inventory.map((row)=>({id:row.sku??row.id,name:row.name??row.sku,variant:row.kind??'Product',category:row.kind??'Product',image:row.photo??'/images/logo.png',stock:Number(row.stock??row.available??0),sold:Number(row.sold??0),revenue:money(row.revenue??0)}))
  const low=inventory.filter((row)=>Number(row.stock??row.available??0)<=Number(row.threshold??0)).length;const pending=orders.filter((order)=>['confirmed','packed'].includes(order.status)).length;const rto=orders.filter((order)=>order.status==='rto').length;const cod=orders.filter((order)=>order.cod>0&&!['cancelled','delivered'].includes(order.status)).length
  const actionItems=[{id:1,label:'Low stock products',detail:'Review reorder levels',count:low,tone:'warning',icon:PackageSearch,path:'/inventory'},{id:2,label:'Orders pending shipment',detail:'Ready for dispatch',count:pending,tone:'success',icon:Truck,path:'/shipments'},{id:3,label:'RTO shipments',detail:'Awaiting reconciliation',count:rto,tone:'warning',icon:RotateCcw,path:'/rto'},{id:4,label:'Pending COD collections',detail:'Awaiting collection or settlement',count:cod,tone:'neutral',icon:Banknote,path:'/payments'}]
  return {metrics,orders,statuses,products,sales:Array.from(salesMap.values()).slice(-14),movements:Array.from(movementMap.values()).slice(-14),actionItems,reports:reportsQuery.data??{},isLoading:results.some((query)=>query.isLoading),isError:results.every((query)=>query.isError),refetch:()=>Promise.all(results.map((query)=>query.refetch()))}
}
