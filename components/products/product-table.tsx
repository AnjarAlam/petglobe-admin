"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Edit, Trash2, Star, AlertTriangle } from "lucide-react";
import { Package } from "lucide-react";
import type { Product } from "@/types/ecommerce";

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  getStatusColor: (status: string) => string;
}

export function ProductTable({ products, onEdit, onDelete, onViewDetails, getStatusColor }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No products found matching your criteria.</p>
      </div>
    );
  }

  // Calculate total stock from variantMatrix
  const getTotalStock = (product: Product) => {
    return product.variantMatrix?.reduce((sum, v) => sum + (v.stock ?? 0), 0) ?? 0;
  };

  const isLowStock = (product: Product) => {
    const totalStock = getTotalStock(product);
    const lowStockThreshold = 10; // default threshold
    return totalStock <= lowStockThreshold;
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            {/* <TableHead>Category</TableHead> */}
            <TableHead>Vendor</TableHead>
            {/* <TableHead>Price</TableHead> */}
            {/* <TableHead>Inventory</TableHead> */}
            {/* <TableHead>Status</TableHead> */}
            <TableHead>Rating</TableHead>
            <TableHead className="w-[50px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => {
            const totalStock = getTotalStock(product);
            return (
              <TableRow key={product.id}>
                {/* Product Info */}
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        {product.name}
                        {product.featured && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                      </div>
                      <div className="text-sm text-muted-foreground">SKU: {product.sku ?? "-"}</div>
                    </div>
                  </div>
                </TableCell>

                {/* Category */}
                {/* <TableCell>
                  <div>
                    <div className="font-medium">{product.category}</div>
                    <div className="text-sm text-muted-foreground">{product.subcategory ?? "-"}</div>
                  </div>
                </TableCell> */}

                {/* Vendor */}
                <TableCell>
                  <div className="text-sm">{product.vendorId?.vendorName ?? "-"}</div>
                </TableCell>

                {/* Price */}
                {/* <TableCell>
                  <div>
                    <div className="font-medium">${product.price?.toFixed(2) ?? "0.00"}</div>
                    {product.originalPrice && (
                      <div className="text-sm text-muted-foreground line-through">
                        ${product.originalPrice.toFixed(2)}
                      </div>
                    )}
                  </div>
                </TableCell> */}

                {/* Inventory */}
                {/* <TableCell>
                  <div className="flex items-center gap-2">
                    <span className={isLowStock(product) ? "text-red-600 font-medium" : ""}>
                      {totalStock}
                    </span>
                    {isLowStock(product) && <AlertTriangle className="h-4 w-4 text-red-500" />}
                  </div>
                </TableCell> */}

                {/* Status */}
                {/* <TableCell>
                  <Badge className={getStatusColor(product.status ?? "inactive")}>
                    {(product.status ?? "Inactive").charAt(0).toUpperCase() +
                      (product.status ?? "Inactive").slice(1)}
                  </Badge>
                </TableCell> */}

                {/* Rating */}
                <TableCell>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span>{(product.rating ?? 0).toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">({product.reviewCount ?? 0})</span>
                  </div>
                </TableCell>

                {/* Actions */}
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onViewDetails(product)}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      {/* <DropdownMenuItem onClick={() => onEdit(product)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem> */}
                      <DropdownMenuItem onClick={() => onDelete(product)} className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
