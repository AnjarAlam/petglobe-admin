"use client"

import type React from "react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, Package, Truck, CheckCircle } from "lucide-react"
import type { Order } from "@/store/order-store"

interface OrderTableProps {
  orders: any[]
  onViewDetails: (order: any) => void
  onUpdateStatus: (order: any) => string
  getStatusColor: (status: string) => string
  getStatusIcon: (status: string) => React.ReactNode
}

export function OrderTable({ orders, onViewDetails, onUpdateStatus, getStatusColor, getStatusIcon }: OrderTableProps) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No orders found matching your criteria.</p>
      </div>
    )
  }

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case "pending":
        return "processing"
      case "processing":
        return "shipped"
      case "shipped":
        return "delivered"
      default:
        return null
    }
  }

  const getNextStatusLabel = (currentStatus: string) => {
    switch (currentStatus) {
      case "pending":
        return "Mark Processing"
      case "processing":
        return "Mark Shipped"
      case "shipped":
        return "Mark Delivered"
      default:
        return null
    }
  }

  const getNextStatusIcon = (currentStatus: string) => {
    switch (currentStatus) {
      case "pending":
        return <Package className="h-4 w-4 mr-2" />
      case "processing":
        return <Truck className="h-4 w-4 mr-2" />
      case "shipped":
        return <CheckCircle className="h-4 w-4 mr-2" />
      default:
        return null
    }
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Vendor-Name</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Items</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[50px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>
                <div>
                  <div className="font-medium">{order.orderNumber}</div>
                  <div className="text-sm text-muted-foreground">
                    {order.items?.length} item{order.items?.length !== 1 ? "s" : ""}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{order.fullName || "Unknown Customer"}</div>
                  <div className="text-sm text-muted-foreground">{order.email || "No email"}</div>
                </div>
              </TableCell>
               <TableCell>
                <div className="font-medium">{order.items?.[0]?.vendorName || "Unknown vendor"}</div>

              </TableCell>
              <TableCell>
                <div className="text-sm">{new Date(order.createdAt).toLocaleDateString()}</div>
              </TableCell>
              <TableCell>
              <div className="text-sm">
              {order.items && order.items.length > 0 ? (
                <>
                  {order.items.slice(0, 2).map((item: any, index: number) => (
                    <div key={index} className="truncate max-w-[150px]">
                      {item.qty}x {item.name || item.category || item.species || "Unknown Product"}
                    </div>
                  ))}
                  {order.items.length > 2 && (
                    <div className="text-muted-foreground">
                      +{order.items.length - 2} 
                    </div>
                  )}
                </>
              ) : (
                <div>No items</div>
              )}
            </div>
              </TableCell>
              <TableCell>
              <div className="font-medium">₹{(order.totalAmount ?? order.total ?? 0).toFixed(2)}</div>
              </TableCell>
              <TableCell>
                <Badge className={getStatusColor(order.status)}>
                  <span className="flex items-center gap-1">
                    {getStatusIcon(order.status)}
                    {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                  </span>
                </Badge>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetails(order)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </DropdownMenuItem>    
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}