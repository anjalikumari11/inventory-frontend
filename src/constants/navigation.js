import {
  Boxes,
  ClipboardList,
  CreditCard,
  FileText,
  LayoutDashboard,
  Package,
  PackageX,
  ReceiptText,
  RotateCcw,
  Settings,
  ShoppingCart,
  Store,
  Truck,
  Users,
} from 'lucide-react'

export const navigationGroups = [
  {
    label: 'Workspace',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { label: 'Products', path: '/products', icon: Package },
      { label: 'Inventory', path: '/inventory', icon: Boxes },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Orders', path: '/orders', icon: ShoppingCart },
      { label: 'Customers', path: '/customers', icon: Users },
      { label: 'Shipments', path: '/shipments', icon: Truck },
      { label: 'NDR', path: '/ndr', icon: PackageX },
      { label: 'RTO', path: '/rto', icon: RotateCcw },
    ],
  },
  {
    label: 'Business',
    items: [
      { label: 'Suppliers', path: '/suppliers', icon: Store },
      { label: 'Purchases', path: '/purchases', icon: ClipboardList },
      { label: 'Payments', path: '/payments', icon: CreditCard },
      { label: 'Invoices', path: '/invoices', icon: ReceiptText },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Reports', path: '/reports', icon: FileText },
      { label: 'Settings', path: '/settings', icon: Settings },
    ],
  },
]

export const navigationItems = navigationGroups.flatMap((group) => group.items)

export function getNavigationItem(pathname) {
  return navigationItems.find((item) => pathname === item.path || pathname.startsWith(`${item.path}/`))
}
