import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Vendor, Product, Customer, Order, Category } from "@/types/ecommerce"
import { mockVendors, mockProducts, mockCustomers, mockOrders, mockCategories } from "@/data/ecommerce-mock-data"

// Unified Ecommerce Store
interface EcommerceState {
  vendors: Vendor[]
  products: Product[]
  customers: Customer[]
  orders: Order[]
  categories: Category[]
  loading: boolean

  // Vendor methods
  addVendor: (vendor: Omit<Vendor, "id" | "createdAt" | "updatedAt">) => void
  updateVendor: (id: string, updates: Partial<Vendor>) => void
  deleteVendor: (id: string) => void
  approveVendor: (id: string) => void
  rejectVendor: (id: string) => void
  suspendVendor: (id: string) => void
  getVendorById: (id: string) => Vendor | undefined
  getPendingVendors: () => Vendor[]

  // Product methods
  addProduct: (product: Omit<Product, "id" | "createdAt" | "updatedAt">) => void
  updateProduct: (id: string, updates: Partial<Product>) => void
  deleteProduct: (id: string) => void
  getProductById: (id: string) => Product | undefined
  getProductsByVendor: (vendorId: string) => Product[]
  getLowStockProducts: () => Product[]
  getFeaturedProducts: () => Product[]

  // Customer methods
  addCustomer: (customer: Omit<Customer, "id" | "createdAt" | "updatedAt">) => void
  updateCustomer: (id: string, updates: Partial<Customer>) => void
  deleteCustomer: (id: string) => void
  getCustomerById: (id: string) => Customer | undefined
  blockCustomer: (id: string) => void
  unblockCustomer: (id: string) => void

  // Order methods
  addOrder: (order: Omit<Order, "id" | "createdAt" | "updatedAt">) => void
  updateOrder: (id: string, updates: Partial<Order>) => void
  updateOrderStatus: (id: string, status: Order["status"]) => void
  getOrderById: (id: string) => Order | undefined
  getOrdersByCustomer: (customerId: string) => Order[]
  getRecentOrders: (limit?: number) => Order[]
  getPendingOrders: () => Order[]
  getProcessingOrders: () => Order[]
  getShippedOrders: () => Order[]
  getDeliveredOrders: () => Order[]

  // Initialize methods
  initialize: () => void
}

export const useEcommerceStore = create<EcommerceState>()(
  persist(
    (set, get) => ({
      vendors: [],
      products: [],
      customers: [],
      orders: [],
      categories: [],
      loading: false,

      initialize: () => {
        const { vendors, products, customers, orders, categories } = get()
        if (vendors.length === 0 || products.length === 0 || customers.length === 0 || orders.length === 0) {
          set({
            vendors: mockVendors,
            products: mockProducts,
            customers: mockCustomers,
            orders: mockOrders,
            categories: mockCategories,
          })
        }
      },

      // Vendor methods
      addVendor: (vendorData) => {
        const newVendor: Vendor = {
          ...vendorData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({ vendors: [...state.vendors, newVendor] }))
      },

      updateVendor: (id, updates) => {
        set((state) => ({
          vendors: state.vendors.map((vendor) =>
            vendor.id === id ? { ...vendor, ...updates, updatedAt: new Date().toISOString() } : vendor,
          ),
        }))
      },

      deleteVendor: (id) => {
        set((state) => ({
          vendors: state.vendors.filter((vendor) => vendor.id !== id),
        }))
      },

      approveVendor: (id) => {
        get().updateVendor(id, { status: "approved" })
      },

      rejectVendor: (id) => {
        get().updateVendor(id, { status: "rejected" })
      },

      suspendVendor: (id) => {
        get().updateVendor(id, { status: "suspended" })
      },

      getVendorById: (id) => {
        return get().vendors.find((vendor) => vendor.id === id)
      },

      getPendingVendors: () => {
        return get().vendors.filter((vendor) => vendor.status === "pending")
      },

      // Product methods
      addProduct: (productData) => {
        const newProduct: Product = {
          ...productData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({ products: [...state.products, newProduct] }))
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...updates, updatedAt: new Date().toISOString() } : product,
          ),
        }))
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
        }))
      },

      getProductById: (id) => {
        return get().products.find((product) => product.id === id)
      },

      getProductsByVendor: (vendorId) => {
        return get().products.filter((product) => product.vendorId === vendorId)
      },

      getLowStockProducts: () => {
        return get().products.filter((product) => product.stock <= 10)
      },

      getFeaturedProducts: () => {
        return get().products.filter((product) => product.featured)
      },

      // Customer methods
      addCustomer: (customerData) => {
        const newCustomer: Customer = {
          ...customerData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({ customers: [...state.customers, newCustomer] }))
      },

      updateCustomer: (id, updates) => {
        set((state) => ({
          customers: state.customers.map((customer) =>
            customer.id === id ? { ...customer, ...updates, updatedAt: new Date().toISOString() } : customer,
          ),
        }))
      },

      deleteCustomer: (id) => {
        set((state) => ({
          customers: state.customers.filter((customer) => customer.id !== id),
        }))
      },

      getCustomerById: (id) => {
        return get().customers.find((customer) => customer.id === id)
      },

      blockCustomer: (id) => {
        get().updateCustomer(id, { status: "blocked" })
      },

      unblockCustomer: (id) => {
        get().updateCustomer(id, { status: "active" })
      },

      // Order methods
      addOrder: (orderData) => {
        const newOrder: Order = {
          ...orderData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({ orders: [...state.orders, newOrder] }))
      },

      updateOrder: (id, updates) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, ...updates, updatedAt: new Date().toISOString() } : order,
          ),
        }))
      },

      updateOrderStatus: (id, status) => {
        const order = get().getOrderById(id)
        if (!order) return

        const timeline = {
          id: Date.now().toString(),
          status,
          message: `Order status updated to ${status}`,
          timestamp: new Date().toISOString(),
          user: "Admin",
        }

        get().updateOrder(id, {
          status,
          timeline: [...(order.timeline || []), timeline],
        })
      },

      getOrderById: (id) => {
        return get().orders.find((order) => order.id === id)
      },

      getOrdersByCustomer: (customerId) => {z
        return get().orders.filter((order) => order.customer.id === customerId)
      },

      getRecentOrders: (limit = 10) => {
        return get()
          .orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, limit)
      },

      getPendingOrders: () => {
        return get().orders.filter((order) => order.status === "pending")
      },

      getProcessingOrders: () => {
        return get().orders.filter((order) => order.status === "processing")
      },

      getShippedOrders: () => {
        return get().orders.filter((order) => order.status === "shipped")
      },

      getDeliveredOrders: () => {
        return get().orders.filter((order) => order.status === "delivered")
      },
    }),
    {
      name: "ecommerce-storage",
    },
  ),
)

if (typeof window !== "undefined") {
  useEcommerceStore.getState().initialize()
}

export const useVendorStore = () => {
  const store = useEcommerceStore()
  return {
    vendors: store.vendors,
    loading: store.loading,
    addVendor: store.addVendor,
    updateVendor: store.updateVendor,
    deleteVendor: store.deleteVendor,
    approveVendor: store.approveVendor,
    rejectVendor: store.rejectVendor,
    suspendVendor: store.suspendVendor,
    getVendorById: store.getVendorById,
    getPendingVendors: store.getPendingVendors,
    initializeVendors: store.initialize,
  }
}

export const useProductStore = () => {
  const store = useEcommerceStore()
  return {
    products: store.products,
    categories: store.categories,
    loading: store.loading,
    addProduct: store.addProduct,
    updateProduct: store.updateProduct,
    deleteProduct: store.deleteProduct,
    getProductById: store.getProductById,
    getProductsByVendor: store.getProductsByVendor,
    getLowStockProducts: store.getLowStockProducts,
    getFeaturedProducts: store.getFeaturedProducts,
    initializeProducts: store.initialize,
  }
}

export const useCustomerStore = () => {
  const store = useEcommerceStore()
  return {
    customers: store.customers,
    loading: store.loading,
    addCustomer: store.addCustomer,
    updateCustomer: store.updateCustomer,
    deleteCustomer: store.deleteCustomer,
    getCustomerById: store.getCustomerById,
    blockCustomer: store.blockCustomer,
    unblockCustomer: store.unblockCustomer,
    initializeCustomers: store.initialize,
  }
}

export const useOrderStore = () => {
  const store = useEcommerceStore()
  return {
    orders: store.orders,
    loading: store.loading,
    addOrder: store.addOrder,
    updateOrder: store.updateOrder,
    updateOrderStatus: store.updateOrderStatus,
    getOrderById: store.getOrderById,
    getOrdersByCustomer: store.getOrdersByCustomer,
    getRecentOrders: store.getRecentOrders,
    getPendingOrders: store.getPendingOrders,
    initializeOrders: store.initialize,
    getProcessingOrders: store.getProcessingOrders,
    getShippedOrders: store.getShippedOrders,
    getDeliveredOrders: store.getDeliveredOrders,
  }
}
