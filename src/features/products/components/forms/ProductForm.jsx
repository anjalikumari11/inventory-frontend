import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Save } from 'lucide-react'
import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { productSchema } from '../../schemas/productSchema'
import ProductImageUpload from './ProductImageUpload'
import ProductVariantForm from './ProductVariantForm'

const defaults = { name:'', kind:'Product', variant:'', category:"Men's Wellness", description:'', sku:'', price:0, purchasePrice:0, gst:18, weight:'', dimensions:'', capsuleCount:'30 Capsules', status:'active', opening:0, threshold:0, image:'' }

function ProductForm({ product, onSubmit, submitting, title }) {
  const { register, handleSubmit, setValue, reset, control, formState:{ errors } } = useForm({ resolver:zodResolver(productSchema), defaultValues:product || defaults })
  useEffect(() => { if (product) reset({ ...defaults, ...product }) }, [product, reset])
  const image = useWatch({ control, name:'image' })
  return (
    <form className="product-form product-glass-card" onSubmit={handleSubmit(onSubmit)}>
      <header><Link to="/products" aria-label="Back to products"><ArrowLeft /></Link><div><p>Products / Catalogue</p><h1>{title}</h1><span>Changes are validated and persisted by the Ayudravya API.</span></div></header>
      <div className="product-form-layout">
        <ProductImageUpload value={image} onChange={(value) => setValue('image', value, { shouldValidate:true })} error={errors.image?.message} />
        <div className="product-form-fields">
          <fieldset className="product-form-section"><legend>Product information</legend><div className="product-form-grid"><label>Product name<input {...register('name')} />{errors.name&&<small>{errors.name.message}</small>}</label><label>Product kind<select {...register('kind')} disabled={Boolean(product)}><option>Product</option><option>Sample</option><option>Packaging</option><option>Combo</option></select>{product&&<small>Product kind is permanent.</small>}</label><label>Product subtitle<input {...register('variant')} />{errors.variant&&<small>{errors.variant.message}</small>}</label><label>Category<select {...register('category')}><option>Men&apos;s Wellness</option><option>Weight Management</option></select></label><label>Status<select {...register('status')}><option value="active">Active</option><option value="archived">Archived</option></select></label><label className="product-field-wide">Description<textarea rows="4" {...register('description')} />{errors.description&&<small>{errors.description.message}</small>}</label></div></fieldset>
          <ProductVariantForm register={register} errors={errors} editing={Boolean(product)} />
          <fieldset className="product-form-section"><legend>Inventory controls</legend><div className="product-form-grid">{!product&&<label>Opening stock<input type="number" min="0" step="1" {...register('opening')} />{errors.opening&&<small>{errors.opening.message}</small>}</label>}<label>Low-stock threshold<input type="number" min="0" step="1" {...register('threshold')} />{errors.threshold&&<small>{errors.threshold.message}</small>}</label></div></fieldset>
          <fieldset className="product-form-section"><legend>Product specifications</legend><div className="product-form-grid"><label>GST (%)<input type="number" min="0" max="28" {...register('gst')} /></label><label>Weight<input {...register('weight')} placeholder="60 g" />{errors.weight&&<small>{errors.weight.message}</small>}</label><label className="product-field-wide">Dimensions<input {...register('dimensions')} placeholder="7 × 7 × 12 cm" />{errors.dimensions&&<small>{errors.dimensions.message}</small>}</label></div></fieldset>
        </div>
      </div>
      <footer><Link to="/products">Cancel</Link><button type="submit" disabled={submitting}><Save />{submitting?'Saving…':'Save Product'}</button></footer>
    </form>
  )
}

export default ProductForm
