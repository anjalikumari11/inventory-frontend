import { useNavigate, useParams } from 'react-router-dom'
import ProductForm from '../components/forms/ProductForm'
import ProductSkeleton from '../components/shared/ProductSkeleton'
import { useProductMutations } from '../hooks/useProductMutations'
import { useProduct } from '../hooks/useProducts'
import '../styles/productTheme.css'
import '../styles/products.css'

function EditProductPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { data: product, isLoading } = useProduct(productId)
  const { updateProduct } = useProductMutations()
  if (isLoading) return <div className="products-page"><ProductSkeleton /></div>
  if (!product) return <div className="products-page product-error"><h1>Product not found</h1></div>
  const submit = (values) => updateProduct.mutate({ id: productId, values }, { onSuccess: () => navigate('/products') })
  return <div className="products-page product-form-page"><ProductForm title={`Edit ${product.name}`} product={product} onSubmit={submit} submitting={updateProduct.isPending} /></div>
}

export default EditProductPage
