"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Edit,
  Star,
  DollarSign,
  Phone,
  Mail,
  MapPin,
  Building,
  CreditCard,
} from "lucide-react"
import type { Vendor } from "@/types/ecommerce"


interface VendorDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  vendor: Vendor | null
  onEdit: (vendor: Vendor) => void
  onApprove: (vendorId: string) => void
  onReject: (vendorId: string) => void
  onSuspend: (vendorId: string) => void
}

export function VendorDetailsModal({
  open,
  onOpenChange,
  vendor,
  onEdit,
  onApprove,
  onReject,
  onSuspend,
}: VendorDetailsModalProps) {
  if (!vendor) return null

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
      case "suspended":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl">{vendor.businessName}</DialogTitle>
              <DialogDescription className="text-base mt-1">
                Contact: {vendor.name} • Joined {new Date(vendor.joinedAt).toLocaleDateString()}
              </DialogDescription>
            </div>
            <Badge className={getStatusColor(vendor.status)}>
              {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rating</CardTitle>
                <Star className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{vendor.rating.toFixed(1)}</div>
                <p className="text-xs text-muted-foreground">Average rating</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                <DollarSign className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${vendor.totalSales.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Lifetime revenue</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Commission</CardTitle>
                <div className="h-4 w-4 text-muted-foreground">%</div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{vendor.commission}%</div>
                <p className="text-xs text-muted-foreground">Commission rate</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">{vendor.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <p className="text-sm text-muted-foreground">{vendor.phone}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">{vendor.address}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Business Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Business Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Business Type</p>
                  <p className="text-sm text-muted-foreground">{vendor.businessType}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Tax ID</p>
                  <p className="text-sm text-muted-foreground">{vendor.taxId}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Last Active</p>
                  <p className="text-sm text-muted-foreground">{new Date(vendor.lastActive).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Member Since</p>
                  <p className="text-sm text-muted-foreground">{new Date(vendor.joinedAt).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bank Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Bank Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Account Name</p>
                  <p className="text-sm text-muted-foreground"> {vendor.bankDetails?.accountName || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Bank Name</p>
                  <p className="text-sm text-muted-foreground">{vendor.bankDetails?.bankName || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Account Number</p>
                  <p className="text-sm text-muted-foreground">{vendor.bankDetails?.accountNumber || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Routing Number</p>
                  <p className="text-sm text-muted-foreground">{vendor.bankDetails?.routingNumber || "N/A"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-4">
          <Button onClick={() => onEdit(vendor)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Vendor
          </Button>

          {vendor.status === "pending" && (
            <>
              <Button
                onClick={() => onApprove(vendor._id)}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve
              </Button>

              <Button
                onClick={() => onReject(vendor._id)}
                variant="destructive"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reject
              </Button>
            </>
          )}

          {vendor.status === "approved" && (
            <Button
              onClick={() => onSuspend(vendor._id)}
              variant="outline"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Suspend
            </Button>
          )}
        </div>

        </div>
      </DialogContent>
    </Dialog>
  )
}
