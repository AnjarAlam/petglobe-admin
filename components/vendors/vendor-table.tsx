"use client"

import type React from "react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, Trash2, CheckCircle, XCircle, AlertTriangle } from "lucide-react"
import { useVendorStore, Vendor as VendorType } from "@/store/vendor-store"

interface VendorTableProps {
  vendors: VendorType[]
  onEdit: (vendor: VendorType) => void
  onDelete: (vendor: VendorType) => void
  onViewDetails: (vendor: VendorType) => void
  getStatusColor: (status: string) => string
  getStatusIcon: (status: string) => React.ReactNode
}

export function VendorTable({
  vendors,
  onEdit,
  onDelete,
  onViewDetails,
  getStatusColor,
  getStatusIcon,
}: VendorTableProps) {

  const updateVendorStatus = useVendorStore((state) => state.updateVendorStatus)

  if (vendors.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No vendors found matching your criteria.</p>
      </div>
    )
  }

  const handleStatusChange = async (vendor: VendorType, newStatus: "pending" | "approved" | "rejected" | "suspended") => {
    const updatedVendor = await updateVendorStatus(vendor._id!, newStatus)
    if (!updatedVendor) {
      alert("Failed to update vendor status")
    }
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vendor</TableHead>
            <TableHead>Business</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="w-[50px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vendors.map((vendor) => (
            <TableRow key={vendor._id || vendor.vendorName}>
              <TableCell>
                <div>
                  <div className="font-medium">{vendor.vendorName}</div>
                  <div className="text-sm text-muted-foreground">{vendor.email}</div>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{vendor.businessName}</div>
                  <div className="text-sm text-muted-foreground">{vendor.businessType}</div>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="text-sm">{vendor.phone}</div>
                  <div className="text-sm text-muted-foreground truncate max-w-[200px]">{vendor.address}</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge className={getStatusColor(vendor.status || "")}>
                  <span className="flex items-center gap-1">
                    {getStatusIcon(vendor.status || "")}
                    {vendor.status ? vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1) : ""}
                  </span>
                </Badge>
              </TableCell>
              <TableCell>
                <div className="text-sm">{vendor.joinedAt ? new Date(vendor.joinedAt).toLocaleDateString() : ""}</div>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetails(vendor)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(vendor)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    {vendor.status === "pending" && (
                      <>
                        <DropdownMenuItem onClick={() => handleStatusChange(vendor, "approved")}>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(vendor, "rejected")}>
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </DropdownMenuItem>
                      </>
                    )}
                    {vendor.status === "approved" && (
                      <DropdownMenuItem onClick={() => handleStatusChange(vendor, "suspended")}>
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Suspend
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => onDelete(vendor)} className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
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
