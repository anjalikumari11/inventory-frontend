import { inventoryApi as backendInventoryApi } from '../../../api/inventory.api'
import { reportsApi } from '../../../api/reports.api'

function normalizeInventory(row) {
  const sku=String(row.sku??row.id??'')
  return { ...row,id:sku,sku,name:row.name??sku,variant:row.variant??row.kind??'Product',category:row.kind??'Product',image:row.photo??row.image??'/images/logo.png',available:Number(row.available??row.stock??row.quantity??0),reserved:Number(row.reserved??0),inTransit:Number(row.inTransit??row.in_transit??0),rto:Number(row.rto??0),quarantine:Number(row.quarantine??0),damaged:Number(row.damaged??0),delivered:Number(row.delivered??0),threshold:Number(row.threshold??0),updatedAt:row.updatedAt??row.updated_at??null }
}

export const inventoryApi = {
  isConfigured:true,
  async list(params={},signal){const rows=await backendInventoryApi.list(params,signal);const items=(Array.isArray(rows)?rows:rows?.items??[]).map(normalizeInventory);return {items,total:items.length,permissions:{canStockIn:true,canAdjust:true,canViewMovements:true},source:'api',lastUpdated:new Date().toISOString()}},
  async movements(params={},signal){const rows=await backendInventoryApi.movements(params,signal);return {items:Array.isArray(rows)?rows:rows?.items??[],total:Array.isArray(rows)?rows.length:rows?.total??0,source:'api'}},
  async report(params={},signal){const data=await reportsApi.reports(params,signal);return {...data,movementTrend:data?.movementTrend??data?.period?.movementTrend??[]}},
  async stockIn({payload}){return backendInventoryApi.adjustProduct(payload.inventoryId,{type:'Addition',qty:Number(payload.quantity),reason:payload.reason,date:new Date().toISOString().slice(0,10)})},
  async adjust({payload}){return backendInventoryApi.adjustProduct(payload.inventoryId,{type:'Correction',qty:Number(payload.adjustment),reason:payload.reason,date:new Date().toISOString().slice(0,10)})},
}
