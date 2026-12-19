import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, UserRoundPlus, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { customerSchema } from '../schemas/customerSchema'

const defaultValues={name:'',phone:'',alternatePhone:'',email:'',addressLine1:'',addressLine2:'',city:'',state:'',pinCode:''}

function Field({ label, name, register, error, ...props }) {
  return <label className={error?'has-error':''}>{label}<input {...register(name)} {...props}/>{error&&<small>{error.message}</small>}</label>
}

function CustomerFormDrawer({ customer, onClose }) {
  const [validated,setValidated]=useState(false)
  const closeRef=useRef(null)
  const values=customer?{name:customer.name,phone:'',alternatePhone:'',email:customer.email,addressLine1:customer.defaultAddress.line1,addressLine2:customer.defaultAddress.line2,city:customer.city,state:customer.state,pinCode:customer.pinCode}:defaultValues
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm({resolver:zodResolver(customerSchema),defaultValues:values,mode:'onBlur'})
  useEffect(()=>{const previous=document.activeElement;closeRef.current?.focus();const handler=(event)=>event.key==='Escape'&&onClose();document.addEventListener('keydown',handler);return()=>{document.removeEventListener('keydown',handler);previous?.focus()}},[onClose])
  const onSubmit=()=>setValidated(true)
  return <div className="customer-drawer-backdrop" onMouseDown={(event)=>event.target===event.currentTarget&&onClose()}><aside className="customer-form-drawer" role="dialog" aria-modal="true" aria-labelledby="customer-form-title"><header><div><UserRoundPlus/><span><small>{customer?'EDIT CUSTOMER':'NEW CUSTOMER'}</small><h2 id="customer-form-title">{customer?'Update customer':'Add customer'}</h2></span></div><button ref={closeRef} type="button" onClick={onClose} aria-label="Close customer form"><X/></button></header><form onSubmit={handleSubmit(onSubmit)} noValidate><fieldset><legend>Personal information</legend><Field label="Full name" name="name" register={register} error={errors.name}/><div className="customer-form-grid"><Field label="Primary mobile" name="phone" register={register} error={errors.phone} placeholder="9876543210"/><Field label="Alternate mobile" name="alternatePhone" register={register} error={errors.alternatePhone} placeholder="Optional"/></div><Field label="Email address" name="email" register={register} error={errors.email} type="email" placeholder="Optional"/></fieldset><fieldset><legend>Delivery address</legend><Field label="Address line 1" name="addressLine1" register={register} error={errors.addressLine1}/><Field label="Address line 2" name="addressLine2" register={register} error={errors.addressLine2} placeholder="Optional"/><div className="customer-form-grid"><Field label="City" name="city" register={register} error={errors.city}/><Field label="State" name="state" register={register} error={errors.state}/></div><div className="customer-form-grid"><Field label="PIN code" name="pinCode" register={register} error={errors.pinCode} inputMode="numeric"/><label>Country<input value="India" readOnly/></label></div></fieldset>{validated&&<div className="customer-validation-success"><CheckCircle2/><span><strong>Validation passed</strong><small>A customer API contract is required before this record can be saved.</small></span></div>}<footer><button type="button" className="customers-secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="customers-primary-button" disabled={isSubmitting}>{customer?'Validate Update':'Validate Customer'}</button></footer></form></aside></div>
}

export default CustomerFormDrawer
