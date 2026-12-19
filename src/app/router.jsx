import { Navigate, createBrowserRouter } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import CustomerDetailsPage from '../features/customers/pages/CustomerDetailsPage'
import CustomersPage from '../features/customers/pages/CustomersPage'
import Dashboard from '../pages/Dashboard'
import InventoryPage from '../features/inventory/pages/InventoryPage'
import Invoices from '../pages/Invoices'
import Ndr from '../pages/Ndr'
import NotFound from '../pages/NotFound'
import OrdersPage from '../features/orders/pages/OrdersPage'
import CreateOrderPage from '../features/orders/pages/CreateOrderPage'
import OrderDetailPage from '../features/orders/pages/OrderDetailPage'
import Payments from '../pages/Payments'
import AddProductPage from '../features/products/pages/AddProductPage'
import EditProductPage from '../features/products/pages/EditProductPage'
import ProductDetailsPage from '../features/products/pages/ProductDetailsPage'
import ProductsPage from '../features/products/pages/ProductsPage'
import Purchases from '../pages/Purchases'
import Reports from '../pages/Reports'
import Rto from '../pages/Rto'
import Settings from '../pages/Settings'
import Login from '../pages/Login'
import Shipments from '../pages/Shipments'
import Suppliers from '../pages/Suppliers'

const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    path: '/',
    element: <ProtectedRoute><AdminLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/new', element: <AddProductPage /> },
      { path: 'products/:productId', element: <ProductDetailsPage /> },
      { path: 'products/:productId/edit', element: <EditProductPage /> },
      { path: 'inventory', element: <InventoryPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'orders/new', element: <CreateOrderPage /> },
      { path: 'orders/:orderId', element: <OrderDetailPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'customers/:id', element: <CustomerDetailsPage /> },
      { path: 'shipments', element: <Shipments /> },
      { path: 'ndr', element: <Ndr /> },
      { path: 'rto', element: <Rto /> },
      { path: 'suppliers', element: <Suppliers /> },
      { path: 'purchases', element: <Purchases /> },
      { path: 'payments', element: <Payments /> },
      { path: 'invoices', element: <Invoices /> },
      { path: 'reports', element: <Reports /> },
      { path: 'settings', element: <Settings /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
