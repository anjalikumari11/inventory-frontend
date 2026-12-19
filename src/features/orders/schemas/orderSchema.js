import { z } from 'zod'

const money=z.coerce.number().min(0,'Amount cannot be negative')
export const orderSchema=z.object({
  customer:z.object({name:z.string().trim().min(2,'Customer name is required'),mobile:z.string().regex(/^[6-9]\d{9}$/,'Enter a valid 10-digit Indian mobile number'),address:z.string().trim().min(5,'Complete address is required'),city:z.string().trim().min(2,'City is required'),state:z.string().trim().min(2,'State is required'),pin:z.string().regex(/^[1-9]\d{5}$/,'Enter a valid six-digit PIN code')}),
  items:z.array(z.object({sku:z.string().min(1,'Select a product'),qty:z.coerce.number().int().positive().max(1000)})).min(1),delivery:money,choice:z.enum(['split','cod','prepaid']),payment:z.object({ref:z.string().trim(),source:z.string().trim(),date:z.string(),amount:money}),
}).superRefine((values,ctx)=>{if(values.choice!=='cod'){if(!values.payment.ref)ctx.addIssue({code:'custom',path:['payment','ref'],message:'Payment reference is required'});if(!values.payment.source)ctx.addIssue({code:'custom',path:['payment','source'],message:'Payment source is required'});if(!values.payment.date)ctx.addIssue({code:'custom',path:['payment','date'],message:'Payment date is required'});if(values.payment.amount<=0)ctx.addIssue({code:'custom',path:['payment','amount'],message:'Payment amount must be greater than zero'})}})
