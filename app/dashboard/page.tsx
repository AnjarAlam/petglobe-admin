"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useOrderStore } from "@/store/order-store"
import { useVendorStore } from "@/store/vendor-store"
import { useProductStore } from "@/store/product-store"
import { useAuthStore } from "@/store/auth-store"
import { ShoppingCart, Package, Store, DollarSign } from "lucide-react"
import { useEffect } from "react"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Line,
  LineChart,
} from "recharts"

export default function DashboardPage() {
  const { orders, fetchOrders } = useOrderStore()
  const { vendors, fetchVendors } = useVendorStore()
  const { products, fetchProducts } = useProductStore()
  const { user } = useAuthStore()

  useEffect(() => { fetchOrders() }, [fetchOrders])
  useEffect(() => { fetchVendors() }, [fetchVendors])
  useEffect(() => { fetchProducts() }, [fetchProducts])

  // APPROVED VENDORS COUNT
  const approvedVendors = vendors.filter((vendor) => vendor.status === "approved").length

  // ⭐ TOTAL REVENUE
  const totalRevenue = orders.reduce(
    (sum, order) => sum + (Number(order.totalAmount) || 0),
    0
  )

  // PENDING ORDERS COUNT
  const pendingOrders = orders.filter((o) => o.status === "pending").length

  // LOW STOCK PRODUCTS
  const lowStockProducts = products.filter((product) =>
    product.variantMatrix.some((variant) => variant.stock < 10)
  ).length

  // STATUS COUNT MAP
  const ordersByStatus = orders.reduce((acc: Record<string, number>, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1
    return acc
  }, {})

  const orderStatusData = Object.entries(ordersByStatus).map(([status, count]) => ({
    name: status,
    value: count,
  }))

  // ⭐ FIXED – PER-VENDOR REVENUE BASED ON ITEMS
  const vendorRevenueMap: Record<string, number> = {}

  orders.forEach((order) => {
    if (order.items && Array.isArray(order.items)) {
      order.items.forEach((item) => {
        const vendorId = String(item.vendorId)
        const itemTotal = Number(item.price) * Number(item.qty || 1)

        vendorRevenueMap[vendorId] =
          (vendorRevenueMap[vendorId] || 0) + itemTotal
      })
    }
  })

  const vendorsWithRevenue = vendors.map((vendor) => ({
    ...vendor,
    revenue: vendorRevenueMap[String(vendor._id)] || 0,
  }))

  const topVendorStoreVendors = vendorsWithRevenue
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

    console.log("Top Vendors with Revenue:", topVendorStoreVendors)
  // ⭐ MONTHLY REVENUE FIX
  const monthlyRevenue: Record<string, number> = {}

  orders.forEach((order) => {
    const date = order.createdAt ? new Date(order.createdAt) : new Date(order.date)
    const month = date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
    const price = Number(order.totalAmount) || 0
    monthlyRevenue[month] = (monthlyRevenue[month] || 0) + price
  })

  const data = Object.entries(monthlyRevenue)
    .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
    .map(([month, revenue]) => ({ month, revenue }))
    .slice(-4)

  const COLORS: Record<string, string> = {
    delivered: "#16a34a",
    shipped: "#0ea5e9",
    processing: "#facc15",
    pending: "#f97316",
    confirmed: "#a78bfa",
    cancelled: "#dc2626",
    default: "#6b7280",
  }

  const recentOrders = orders.slice(0, 5)

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString()}`,
      description: "Total earnings",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
    },
    {
      title: "Total Orders",
      value: orders.length,
      description: `${pendingOrders} pending`,
      icon: ShoppingCart,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "Active Vendors",
      value: approvedVendors,
      description: `${vendors.length} total vendors`,
      icon: Store,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
    {
      title: "Products",
      value: products.length,
      description: `${lowStockProducts} low stock`,
      icon: Package,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
    },
  ]

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">E-commerce Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.name || "Admin"}! Here's your marketplace overview.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium truncate">{stat.title}</CardTitle>
              <div className={`rounded-full p-2 ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">

        {/* Recent Orders */}
        {/* ⭐ NO CHANGES BELOW THIS POINT – YOUR BASE CODE KEPT SAME */}

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-2xl">Recent Orders</CardTitle>
            <CardDescription>Latest orders in your marketplace</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <div key={order._id} className="flex items-center gap-4">
                    <div className="rounded-full bg-muted p-2">
                      <ShoppingCart className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        Order → <span className="uppercase">{order.fullName}</span>
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {order.orderId || "Customer"} • ₹{Number(order.totalAmount) || 0}
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span className={`inline-flex items-center rounded-full px-3 py-2 text-sm font-medium ${
                        order.status === "delivered"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
                          : order.status === "shipped"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
                          : order.status === "confirmed"
                          ? "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300"
                          : order.status === "pending"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
                          : order.status === "cancelled"
                          ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
                          : "bg-gray-100 text-gray-800 dark:bg-grey-900/20 dark:text-grey-300"
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No orders found</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Order Status Pie */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Order Status</CardTitle>
            <CardDescription>Distribution of order statuses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={orderStatusData} dataKey="value" nameKey="name" outerRadius={100} label>
                    {orderStatusData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[entry.name] || COLORS.default}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Revenue */}
        <Card  >
          <CardHeader>
            <CardTitle className="text-2xl">Monthly Revenue</CardTitle>
            <CardDescription>Revenue breakdown by month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}> 
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#4F46E5" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Vendors */}
        <Card className="lg:col-span-2">
  <CardHeader>
    <CardTitle className="text-2xl">Top Vendors</CardTitle>
    <CardDescription>Ranked by revenue generated</CardDescription>
  </CardHeader>
  <CardContent>
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={topVendorStoreVendors.map((vendor) => ({
            name: vendor.businessName,
            revenue: Number(vendor.revenue) || 0,
          }))}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={(val) => `₹${val.toLocaleString()}`} />
          <Tooltip formatter={(val: number) => `₹${val.toLocaleString()}`} />
          <Legend />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#4F46E5"
            strokeWidth={2}
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </CardContent>
</Card>

      </div>

      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle className="text-2xl">Quick Actions</CardTitle>
          <CardDescription>Common marketplace tasks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="text-sm font-medium">Vendor Management</h4>
            <p className="text-sm text-muted-foreground">• Approve new vendors</p>
            <p className="text-sm text-muted-foreground">• Review vendor applications</p>
            <p className="text-sm text-muted-foreground">• Manage vendor products</p>
          </div>
          <div>
            <h4 className="text-sm font-medium">Order Processing</h4>
            <p className="text-sm text-muted-foreground">• Process pending orders</p>
            <p className="text-sm text-muted-foreground">• Update order status</p>
            <p className="text-sm text-muted-foreground">• Handle refunds</p>
          </div>
        </CardContent>
      </Card>

    </div>
  )
}
