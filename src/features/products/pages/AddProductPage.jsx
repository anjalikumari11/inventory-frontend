import { useNavigate } from 'react-router-dom'
import ProductForm from '../components/forms/ProductForm'
import { useProductMutations } from '../hooks/useProductMutations'
import '../styles/productTheme.css'
import '../styles/products.css'

function AddProductPage() {
  const navigate = useNavigate()
  const { createProduct } = useProductMutations()
  const submit = (values) => createProduct.mutate(values, { onSuccess: () => navigate('/products') })
  return <div className="products-page product-form-page"><ProductForm title="Add Product" onSubmit={submit} submitting={createProduct.isPending} /></div>
}

export default AddProductPage
