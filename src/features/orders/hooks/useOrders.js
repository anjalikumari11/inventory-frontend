import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { ordersApi } from '../../../api/orders.api'
import { normalizeOrder } from '../api/ordersAdapter'

export const orderKeys={all:['orders'],list:(params)=>['orders','list',params],detail:(id)=>['orders','detail',id]}
export function useOrders(params={}){return useQuery({queryKey:orderKeys.list(params),queryFn:async({signal})=>(await ordersApi.list(params,signal)).map(normalizeOrder),placeholderData:keepPreviousData,refetchInterval:60_000})}
export function useOrder(id){return useQuery({queryKey:orderKeys.detail(id),queryFn:async({signal})=>normalizeOrder(await ordersApi.get(id,signal)),enabled:Boolean(id)})}
export function useRawOrder(id){return useQuery({queryKey:[...orderKeys.detail(id),'raw'],queryFn:({signal})=>ordersApi.get(id,signal),enabled:Boolean(id),refetchInterval:30_000})}
