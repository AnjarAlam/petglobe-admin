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
import { useProductStore } from "@/store/ecommerce-store"
import { AlertTriangle } from "lucide-react"
import type { Product } from "@/types/ecommerce"

interface DeleteProductModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  product: Product | null
}

export function DeleteProductModal({ open, onOpenChange, product }: DeleteProductModalProps) {
  const { deleteProduct } = useProductStore()
  const [loading, setLoading] = useState(false)

  if (!product) return null

  const handleDelete = async () => {
    setLoading(true)
    try {
      deleteProduct(product.id)
      onOpenChange(false)
    } catch (error) {
      console.error("Error deleting product:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            Delete Product
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>{product.name}</strong>? This action cannot be undone and will
            permanently remove the product from your catalog.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-muted/50 p-4 rounded-lg">
          <div className="space-y-2">
            <p className="text-sm">
              <strong>Product:</strong> {product.name}
            </p>
            <p className="text-sm">
              <strong>SKU:</strong> {product.sku}
            </p>
            <p className="text-sm">
              <strong>Price:</strong> ${product.price}
            </p>
            <p className="text-sm">
              <strong>Inventory:</strong> {product.inventory?.quantity} units
            </p>
            <p className="text-sm">
              <strong>Total Sales:</strong> {product.totalSales} units
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={loading}>
            {loading ? "Deleting..." : "Delete Product"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
