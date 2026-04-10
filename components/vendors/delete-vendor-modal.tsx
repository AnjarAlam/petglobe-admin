"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
// import { useVendorStore } from "@/store/ecommerce-store"
import { AlertTriangle } from "lucide-react"
import type { Vendor } from "@/types/ecommerce"
import { useVendorStore } from "@/store/vendor-store" 

interface DeleteVendorModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  vendor: Vendor | null
}

export function DeleteVendorModal({ open, onOpenChange, vendor }: DeleteVendorModalProps) {
  const { deleteVendor } = useVendorStore()
  const [loading, setLoading] = useState(false)

  if (!vendor) return null

 const handleDelete = async () => {
  setLoading(true);
  try {
    const vendorId = vendor._id || vendor.id; // fallback to id
    if (!vendorId) throw new Error("Vendor ID is missing");

    const success = await deleteVendor(vendorId);
    if (success) onOpenChange(false);
  } catch (error) {
    console.error("Error deleting vendor:", error);
  } finally {
    setLoading(false);
  }
};



  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            Delete Vendor
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>{vendor.businessName}</strong>? This action cannot be undone and
            will permanently remove all vendor data.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-muted/50 p-4 rounded-lg">
          <div className="space-y-2">
            <p className="text-sm">
              <strong>Business:</strong> {vendor.businessName}
            </p>
            <p className="text-sm">
              <strong>Contact:</strong> {vendor.name}
            </p>
            <p className="text-sm">
              <strong>Email:</strong> {vendor.email}
            </p>
            <p className="text-sm">
              <strong>Total Sales:</strong> ${vendor.totalSales.toLocaleString()}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={loading}>
            {loading ? "Deleting..." : "Delete Vendor"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
