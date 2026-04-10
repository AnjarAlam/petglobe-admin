"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Users, Search, Mail, Phone, ShoppingBag, Calendar } from "lucide-react"
import { useCustomerStore } from "@/store/customer-store"
import { useOrderStore } from "@/store/order-store"

export default function CustomersPage() {
  const { customers, getAllCustomers, loading, error } = useCustomerStore()
  const { orders, fetchOrders } = useOrderStore()

  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    getAllCustomers()
    fetchOrders()
  }, [getAllCustomers, fetchOrders])


  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      (customer.fullName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
      (customer.email?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    return matchesSearch
  })


  const getCustomerOrders = (customer: any) => {
    return orders.filter(
      (o) =>
        String(o.userId) === String(customer._id) || // match by userId
        String(o.email)?.toLowerCase() === String(customer.email)?.toLowerCase() // match by email
    )
  }
  const getCustomerStats = (customer: any) => {
    const customerOrders = getCustomerOrders(customer)

    const totalSpent = customerOrders.reduce(
      (sum, order) => sum + (Number(order.totalAmount) || 0),
      0
    )

    return {
      totalOrders: customerOrders.length,
      totalSpent,
      lastOrder:
        customerOrders.length > 0
          ? customerOrders[customerOrders.length - 1].createdAt
          : null,
    }
  }


  const stats = [
    {
      title: "Total Customers",
      value: customers.length,
      description: "Registered customers",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "Active Customers",
      value: customers.filter((c) => getCustomerOrders(c).length > 0).length,
      description: "Customers with orders",
      icon: ShoppingBag,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
    },
    {
      title: "New This Month",
      value: customers.filter((c) => {
        if (!c.createdAt) return false

        const joinDate = new Date(c.createdAt)
        if (isNaN(joinDate.getTime())) return false

        const now = new Date()
        return (
          joinDate.getMonth() === now.getMonth() &&
          joinDate.getFullYear() === now.getFullYear()
        )
      }).length,

      description: "New customers this month",
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
  ]


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Customers</h1>
        <p className="text-muted-foreground">Manage your customer base and view customer insights.</p>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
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

      <Card>
        <CardHeader>
          <CardTitle>Customer Directory</CardTitle>
          <CardDescription>View and manage all customers</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {loading ? (
            <div>Loading customers...</div>
          ) : error ? (
            <div className="text-red-500">{error}</div>
          ) : (
            <div className="space-y-4">
              {filteredCustomers.map((customer) => {
                const stats = getCustomerStats(customer)

                return (
                  <Card key={customer._id} className="p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="rounded-full bg-muted p-3">
                          <Users className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-semibold">{customer.fullName}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {customer.email}
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {customer.phone || "N/A"}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end gap-2">
                        <div className="flex gap-4 text-sm">
                          <div className="text-center">
                            <div className="font-semibold">{stats.totalOrders}</div>
                            <div className="text-muted-foreground">Orders</div>
                          </div>
                          <div className="text-center">
                            <div className="font-semibold">${stats.totalSpent.toLocaleString()}</div>
                            <div className="text-muted-foreground">Spent</div>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Joined {new Date(customer.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
