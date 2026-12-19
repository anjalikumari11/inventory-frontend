import { zodResolver } from '@hookform/resolvers/zod'
import { PackagePlus } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { inventoryApi } from '../api/inventoryApi'
import { stockInReasons } from '../constants/stockTypes'
import { useStockIn } from '../hooks/useStockMutations'
import { stockInSchema } from '../schemas/inventorySchema'
import { createIdempotencyKey } from '../utils/inventoryHelpers'
import InventoryModal from './InventoryModal'
import ProductInventorySelect from './ProductInventorySelect'
import StockPreview from './StockPreview'

function StockInModal({ open, onClose, items, selectedItem }) {
  const mutation = useStockIn()
  const [idempotencyKey] = useState(createIdempotencyKey)
  const { register, handleSubmit, control, formState: { errors } } = useForm({ resolver: zodResolver(stockInSchema), defaultValues: { inventoryId: selectedItem?.id || '', quantity: '', reason: '', notes: '' } })
  const inventoryId = useWatch({ control, name: 'inventoryId' })
  const quantity = useWatch({ control, name: 'quantity' })
  const item = items.find((entry) => entry.id === inventoryId) || selectedItem
  const submit = (values) => mutation.mutate({ payload: { inventoryId: values.inventoryId, quantity: Number(values.quantity), reason: values.reason, ...(values.notes ? { notes: values.notes } : {}) }, idempotencyKey }, { onSuccess: onClose })
  return <InventoryModal open={open} onClose={onClose} title="Increase Available Stock" eyebrow="Authorized stock in"><form className="inventory-form" onSubmit={handleSubmit(submit)}>{item && <div className="inventory-modal-product"><img src={item.image} alt={`${item.name} bottle`} /><div><strong>{item.name} — {item.variant}</strong><span>{item.sku}</span></div></div>}<ProductInventorySelect items={items} register={register} error={errors.inventoryId} disabled={Boolean(selectedItem)} /><label className="inventory-form-field"><span>Quantity to increase</span><input type="number" min="1" step="1" max="1000000" {...register('quantity')} />{errors.quantity && <small>{errors.quantity.message}</small>}</label><label className="inventory-form-field"><span>Reason or reference</span><select {...register('reason')}><option value="">Select a reason</option>{stockInReasons.map((reason) => <option key={reason}>{reason}</option>)}</select>{errors.reason && <small>{errors.reason.message}</small>}</label><label className="inventory-form-field"><span>Notes <em>optional when supported</em></span><textarea rows="3" {...register('notes')} />{errors.notes && <small>{errors.notes.message}</small>}</label>{item && <StockPreview current={item.available} quantity={quantity} />} {!inventoryApi.isConfigured && <p className="inventory-api-notice">Preview mode: configure VITE_API_BASE_URL and the documented authentication/CSRF contract to enable submission. No stock will be changed.</p>}<footer><button type="button" onClick={onClose}>Cancel</button><button type="submit" className="is-primary" disabled={mutation.isPending || !inventoryApi.isConfigured}><PackagePlus />{mutation.isPending ? 'Submitting…' : 'Confirm Stock In'}</button></footer></form></InventoryModal>
}
export default StockInModal
