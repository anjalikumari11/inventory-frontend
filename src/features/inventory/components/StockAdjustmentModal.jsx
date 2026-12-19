import { zodResolver } from '@hookform/resolvers/zod'
import { SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { inventoryApi } from '../api/inventoryApi'
import { stockOutReasons } from '../constants/stockTypes'
import { useStockAdjustment } from '../hooks/useStockMutations'
import { adjustmentSchema, validateReduction } from '../schemas/inventorySchema'
import { createIdempotencyKey } from '../utils/inventoryHelpers'
import InventoryModal from './InventoryModal'
import ProductInventorySelect from './ProductInventorySelect'
import StockPreview from './StockPreview'

function StockAdjustmentModal({ open, onClose, items, selectedItem, initialDirection = 'increase' }) {
  const mutation = useStockAdjustment()
  const [idempotencyKey] = useState(createIdempotencyKey)
  const { register, handleSubmit, control, setError, formState: { errors } } = useForm({ resolver: zodResolver(adjustmentSchema), defaultValues: { inventoryId: selectedItem?.id || '', direction: initialDirection, quantity: '', reason: '' } })
  const inventoryId = useWatch({ control, name: 'inventoryId' })
  const direction = useWatch({ control, name: 'direction' })
  const quantity = useWatch({ control, name: 'quantity' })
  const item = items.find((entry) => entry.id === inventoryId) || selectedItem
  const submit = (values) => {
    const validation = validateReduction(values, item?.available || 0)
    if (validation) { setError('quantity', { message: validation.quantity }, { shouldFocus: true }); return }
    const signedQuantity = values.direction === 'decrease' ? -Number(values.quantity) : Number(values.quantity)
    mutation.mutate({ payload: { inventoryId: values.inventoryId, adjustment: signedQuantity, reason: values.reason }, idempotencyKey }, { onSuccess: onClose })
  }
  const title = initialDirection === 'decrease' ? 'Reduce Available Stock' : 'Stock Adjustment'
  return <InventoryModal open={open} onClose={onClose} title={title} eyebrow="Audited manual correction"><form className="inventory-form" onSubmit={handleSubmit(submit)}>{item && <div className="inventory-modal-product"><img src={item.image} alt={`${item.name} bottle`} /><div><strong>{item.name} — {item.variant}</strong><span>{item.sku} · Current available {item.available.toLocaleString('en-IN')}</span></div></div>}<ProductInventorySelect items={items} register={register} error={errors.inventoryId} disabled={Boolean(selectedItem)} /><label className="inventory-form-field"><span>Adjustment type</span><select {...register('direction')} disabled={initialDirection === 'decrease'}><option value="increase">Increase correction</option><option value="decrease">Decrease correction</option></select></label><label className="inventory-form-field"><span>Adjustment quantity</span><input type="number" min="1" step="1" max="1000000" {...register('quantity')} />{errors.quantity && <small>{errors.quantity.message}</small>}</label><label className="inventory-form-field"><span>Mandatory reason</span><select {...register('reason')}><option value="">Select a reason</option>{stockOutReasons.map((reason) => <option key={reason}>{reason}</option>)}</select>{errors.reason && <small>{errors.reason.message}</small>}</label>{item && <StockPreview current={item.available} quantity={quantity} direction={direction} />}{!inventoryApi.isConfigured && <p className="inventory-api-notice">Preview mode: the adjustment endpoint is unavailable, so this operation cannot be submitted or persisted.</p>}<footer><button type="button" onClick={onClose}>Cancel</button><button type="submit" className={direction === 'decrease' ? 'is-danger' : 'is-primary'} disabled={mutation.isPending || !inventoryApi.isConfigured}><SlidersHorizontal />{mutation.isPending ? 'Submitting…' : direction === 'decrease' ? 'Confirm Stock Reduction' : 'Confirm Adjustment'}</button></footer></form></InventoryModal>
}
export default StockAdjustmentModal
