"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useOrderStore } from "@/store/order-store"
import { useVendorStore } from "@/store/vendor-store"
import { TrendingUp, DollarSign, Users, Package, Store, BarChart3 } from "lucide-react"
import { useEffect } from "react"
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"

export default function AnalyticsPage() {
  const { orders, fetchOrders } = useOrderStore()
  const { vendors: vendorStoreVendors, fetchVendors } = useVendorStore()

  useEffect(() => { fetchVendors() }, [fetchVendors])
  useEffect(() => { fetchOrders() }, [fetchOrders])

  const totalOrders = orders.length

  const totalRevenue = orders.reduce((sum, order) => {
    const orderTotal = order.items?.reduce(
      (acc, item) => acc + (Number(item.price || 0) * Number(item.qty || 1)),
      0
    ) || 0
    return sum + orderTotal
  }, 0)

  const averageOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0

  const productSalesMap: Record<string, { name: string; totalSold: number }> = {}
    orders.forEach((order) => {
    order.items?.forEach((item) => {
      const productId = typeof item.productId === "string" ? item.productId : item.productId?._id
      const productName = item.name || item.productId?.name || "Unnamed Product"
      const qty = item.qty || 1
      if (!productId) return
      if (!productSalesMap[productId]) {
        productSalesMap[productId] = { name: productName, totalSold: qty }
      } else {
        productSalesMap[productId].totalSold += qty
      }
    })
  })


  const topSellingProducts = Object.entries(productSalesMap)
    .map(([id, data]) => ({ id, ...data }))
    .sort((a, b) => b.totalSold - a.totalSold)
    .slice(0, 5)

  // Monthly Revenue
  const monthlyRevenue: Record<string, number> = {}
  orders.forEach(order => {
    const date = order.createdAt ? new Date(order.createdAt) : new Date(order.date)
    const month = date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
    const orderTotal = order.items?.reduce(
      (acc, item) => acc + (Number(item.price || 0) * Number(item.qty || 1)),
      0
    ) || 0
    monthlyRevenue[month] = (monthlyRevenue[month] || 0) + orderTotal
  })

  // Orders by Status
  const ordersByStatus = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Top Vendors (Revenue from items)
  const vendorRevenueMap: Record<string, number> = {}
  orders.forEach(order => {
    order.items?.forEach(item => {
      const vendorId = String(item.vendorId)
      const itemTotal = Number(item.price || 0) * Number(item.qty || 1)
      vendorRevenueMap[vendorId] = (vendorRevenueMap[vendorId] || 0) + itemTotal
    })
  })

  const vendorsWithRevenue = vendorStoreVendors.map(vendor => ({
    ...vendor,
    revenue: vendorRevenueMap[String(vendor._id)] || 0
  }))

  const topVendorStoreVendors = vendorsWithRevenue
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  // Customer Lifetime Value
  const customerTotals: Record<string, number> = {}
  orders.forEach(order => {
    const customerId = order.customerId
    const orderTotal = order.items?.reduce(
      (acc, item) => acc + (Number(item.price || 0) * Number(item.qty || 1)),
      0
    ) || 0
    if (customerId) {
      customerTotals[customerId] = (customerTotals[customerId] || 0) + orderTotal
    }
  })
  const customerLifetimeValue =
    Object.keys(customerTotals).length > 0
      ? Object.values(customerTotals).reduce((a, b) => a + b, 0) / Object.keys(customerTotals).length
      : 0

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
      title: "Average Order Value",
      value: `₹${averageOrderValue.toFixed(2)}`,
      description: "Per order average",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "Conversion Rate",
      value: "3.2%",
      description: "Visitors to customers",
      icon: BarChart3,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
    {
      title: "Customer Lifetime Value",
      value: `₹${customerLifetimeValue.toFixed(2)}`,
      description: "Average per customer (from orders)",
      icon: Users,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Insights and performance metrics for your e-commerce platform.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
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

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        {/* Top Products */}
         <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
            <CardDescription>Best performing products by sales</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topSellingProducts.map((product, idx) => (
                <div key={product.id} className="flex items-center gap-4">
                  <div className="rounded-full bg-muted p-2 flex-shrink-0">
                    <Package className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1 min-w-0">
                    <p className="text-sm font-medium leading-none truncate">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.totalSold} sold</p>
                  </div>
                  <div className="text-sm font-medium">#{idx + 1}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Orders by Status */}
        <Card>
                <CardHeader>
                  <CardTitle>Order Status</CardTitle>
                  <CardDescription>Distribution of order statuses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="w-full h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <ReBarChart
                        data={Object.entries(ordersByStatus).map(([status, count]) => ({ status, count }))}
                        margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="status" tick={{ fontSize: 15 }} />
                        <YAxis />
                        <Tooltip formatter={(value: number) => `${value} orders`} />
                        <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={50}>
                          {Object.keys(ordersByStatus).map((status) => (
                            <Cell 
                              key={status}
                              fill={
                                status === "delivered"
                                  ? "#16a34a"
                                  : status === "shipped"
                                  ? "#0ea5e9"
                                  : status === "processing"
                                  ? "#facc15"
                                  : status === "pending"
                                  ? "#f97316"
                                  : "#6b7280"
                              }
                            />
                          ))}
                        </Bar>
                      </ReBarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

        {/* Top Vendors */}
        <Card>
          <CardHeader>
            <CardTitle>Top Vendors</CardTitle>
            <CardDescription>Ranked by revenue generated</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topVendorStoreVendors.map((vendor, idx) => (
                <div key={vendor._id} className="flex items-center gap-4">
                  <div className="rounded-full bg-muted p-2 flex-shrink-0">
                    <Store className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1 min-w-0">
                    <p className="text-sm font-medium leading-none truncate">{vendor.businessName}</p>
                    <p className="text-sm text-muted-foreground">₹{vendor.revenue.toLocaleString()} revenue</p>
                  </div>
                  <div className="text-sm font-medium">#{idx + 1}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Revenue */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>Revenue breakdown by month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(monthlyRevenue).map(([month, revenue]) => (
                <div key={month} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{month}</span>
                  <span className="text-sm text-muted-foreground">₹{revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}