"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Edit, Star, Package, DollarSign, TrendingUp, AlertTriangle } from "lucide-react"
import type { Product } from "@/types/ecommerce"

interface ProductDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  product: Product | null
  onEdit: (product: Product) => void
}

export function ProductDetailsModal({ open, onOpenChange, product, onEdit }: ProductDetailsModalProps) {
  if (!product) return null

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      case "inactive":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
      case "draft":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
      case "archived":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    }
  }

  const isLowStock = product.inventory?.quantity <= product.inventory?.lowStockThreshold
  const profitMargin = (((product.price - product.costPrice) / product.price) * 100).toFixed(1)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl flex items-center gap-2">
                {product.name}
                {product.featured && <Star className="h-5 w-5 text-yellow-500 fill-current" />}
              </DialogTitle>
              <DialogDescription className="text-base mt-1">
                SKU: {product.sku} • Vendor: {product.vendorName}
              </DialogDescription>
            </div>
            <Badge className={getStatusColor(product.status)}>
              {product.status?.charAt(0).toUpperCase() + product.status?.slice(1)}
            </Badge>
          </div>
        </DialogHeader>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Product Images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {product.images?.slice(0, 3).map((image, index) => (
                <div key={index} className="aspect-square rounded-lg overflow-hidden bg-muted">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Product Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-muted-foreground">{product.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium">Category</h4>
                    <p className="text-muted-foreground">
                      {product.category} → {product.subcategory}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Tags</h4>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {product.tags?.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {product.weight && (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <h4 className="font-medium">Weight</h4>
                      <p className="text-muted-foreground">{product.weight} lbs</p>
                    </div>
                    {product.dimensions && (
                      <>
                        <div>
                          <h4 className="font-medium">Length</h4>
                          <p className="text-muted-foreground">{product.dimensions?.length}"</p>
                        </div>
                        <div>
                          <h4 className="font-medium">Width</h4>
                          <p className="text-muted-foreground">{product.dimensions?.width}"</p>
                        </div>
                        <div>
                          <h4 className="font-medium">Height</h4>
                          <p className="text-muted-foreground">{product.dimensions.height}"</p>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Selling Price</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${product.price}</div>
                  {product.comparePrice && (
                    <p className="text-xs text-muted-foreground line-through">Was ${product.comparePrice}</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Cost Price</CardTitle>
                  <div className="h-4 w-4 text-muted-foreground">$</div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${product.costPrice}</div>
                  <p className="text-xs text-muted-foreground">Per unit cost</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{profitMargin}%</div>
                  <p className="text-xs text-muted-foreground">
                    ${(product.price - product.costPrice).toFixed(2)} per unit
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Current Stock</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${isLowStock ? "text-red-600" : ""}`}>
                    {product.inventory?.quantity}
                  </div>
                  {isLowStock && (
                    <div className="flex items-center gap-1 text-red-600 text-xs">
                      <AlertTriangle className="h-3 w-3" />
                      Low stock alert
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Low Stock Threshold</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{product.inventory?.lowStockThreshold}</div>
                  <p className="text-xs text-muted-foreground">Alert when below this level</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Inventory Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Track Quantity:</span>
                    <Badge variant={product.inventory?.trackQuantity ? "default" : "secondary"}>
                      {product.inventory?.trackQuantity ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                  {product.barcode && (
                    <div className="flex justify-between">
                      <span>Barcode:</span>
                      <span className="font-mono text-sm">{product.barcode}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rating</CardTitle>
                  <Star className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{product.rating.toFixed(1)}</div>
                  <p className="text-xs text-muted-foreground">{product.reviewCount} reviews</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{product.totalSales}</div>
                  <p className="text-xs text-muted-foreground">Units sold</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${(product.totalSales * product.price).toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Total revenue</p>
                </CardContent>
              </Card>
            </div>

            {/* SEO Information */}
            <Card>
              <CardHeader>
                <CardTitle>SEO Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium">SEO Title</h4>
                  <p className="text-muted-foreground">{product.seo?.title || "Not set"}</p>
                </div>
                <div>
                  <h4 className="font-medium">SEO Description</h4>
                  <p className="text-muted-foreground">{product.seo?.description || "Not set"}</p>
                </div>
                <div>
                  <h4 className="font-medium">Keywords</h4>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {product.seo?.keywords.map((keyword, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4">
          <Button onClick={() => onEdit(product)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Product
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
