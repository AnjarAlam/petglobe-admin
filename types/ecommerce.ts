export interface Vendor {
  private _id(_id: any): void
  vendorName: ReactNode
  id: string
  name: string
  businessName: string
  email: string
  phone: string
  address: string
  status: "pending" | "approved" | "rejected" | "suspended"
  businessType: string
  taxId: string
  bankDetails: {
    accountName: string
    accountNumber: string
    bankName: string
    routingNumber: string
  }
  documents: {
    businessLicense: string
    taxCertificate: string
    identityProof: string
  }
  rating: number
  totalSales: number
  commission: number
  joinedAt: string
  lastActive: string
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  name: string
  description: string
  category: string
  subcategory: string
  vendorId: string
  vendorName: string
  price: number
  comparePrice?: number
  costPrice: number
  sku: string
  barcode?: string
  inventory: {
    quantity: number
    lowStockThreshold: number
    trackQuantity: boolean
  }
  images: string[]
  status: "active" | "inactive" | "draft" | "archived"
  featured: boolean
  tags: string[]
  weight?: number
  dimensions?: {
    length: number
    width: number
    height: number
  }
  seo: {
    title: string
    description: string
    keywords: string[]
  }
  variants?: ProductVariant[]
  rating: number
  reviewCount: number
  totalSales: number
  createdAt: string
  updatedAt: string
}

export interface ProductVariant {
  id: string
  name: string
  options: { [key: string]: string } // e.g., { color: "red", size: "M" }
  price: number
  sku: string
  inventory: number
  image?: string
}

export interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: "male" | "female" | "other"
  addresses: Address[]
  defaultAddressId?: string
  status: "active" | "inactive" | "blocked"
  emailVerified: boolean
  phoneVerified: boolean
  totalOrders: number
  totalSpent: number
  averageOrderValue: number
  lastOrderDate?: string
  customerSince: string
  tags: string[]
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Address {
  id: string
  type: "billing" | "shipping"
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  country: string
  zipCode: string
  phone?: string
  isDefault: boolean
}

export interface Order {
  id: string
  orderNumber: string
  customerId: string
  customerName: string
  customerEmail: string
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded"
  paymentStatus: "pending" | "paid" | "failed" | "refunded" | "partially_refunded"
  fulfillmentStatus: "unfulfilled" | "partial" | "fulfilled"
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  currency: "USD"
  paymentMethod: "credit_card" | "debit_card" | "paypal" | "stripe" | "cash_on_delivery"
  shippingAddress: Address
  billingAddress: Address
  shippingMethod: string
  trackingNumber?: string
  notes?: string
  tags: string[]
  refunds: Refund[]
  timeline: OrderTimeline[]
  createdAt: string
  updatedAt: string
  shippedAt?: string
  deliveredAt?: string
}

export interface OrderItem {
  id: string
  productId: string
  variantId?: string
  name: string
  sku: string
  vendorId: string
  vendorName: string
  quantity: number
  price: number
  total: number
  image: string
  productUrl: string
}

export interface Refund {
  id: string
  amount: number
  reason: string
  status: "pending" | "approved" | "rejected"
  createdAt: string
  processedAt?: string
}

export interface OrderTimeline {
  id: string
  status: string
  message: string
  timestamp: string
  user?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  parentId?: string
  image?: string
  status: "active" | "inactive"
  sortOrder: number
  productCount: number
  createdAt: string
  updatedAt: string
}

export interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  totalVendors: number
  pendingVendors: number
  lowStockProducts: number
  recentOrders: Order[]
  topProducts: Product[]
  revenueGrowth: number
  orderGrowth: number
  customerGrowth: number
}
