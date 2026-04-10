// "use client"

// import type React from "react"
// import { useState, useEffect } from "react"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import { useVendorStore } from "@/store/vendor-store" // ✅ corrected import
// import type { Vendor } from "@/store/vendor-store"

// interface VendorFormModalProps {
//   open: boolean
//   onOpenChange: (open: boolean) => void
//   vendor?: Vendor | null
// }

// export function VendorFormModal({ open, onOpenChange, vendor }: VendorFormModalProps) {
//   const { signupVendor, updateVendor } = useVendorStore()
//   const [loading, setLoading] = useState(false)

//   const [formData, setFormData] = useState({
//     vendorName: "",
//     businessName: "",
//     email: "",
//     phone: "",
//     address: "",
//     businessType: "",
//     taxId: "",
//     status: "pending" as const,
//     commission: 15,
//     bankDetails: {
//       accountName: "",
//       accountNumber: "",
//       bankName: "",
//       routingNumber: "",
//     },
//   })

//   useEffect(() => {
//     if (vendor) {
//       setFormData({
//         vendorName: vendor.vendorName,
//         businessName: vendor.businessName,
//         email: vendor.email,
//         phone: vendor.phone || "",
//         address: vendor.address || "",
//         businessType: vendor.businessType || "",
//         taxId: vendor.taxId || "",
//         status: vendor.status || "pending",
//         commission: vendor.commission,
//         bankDetails: vendor.bankDetails || {
//           accountName: "",
//           accountNumber: "",
//           bankName: "",
//           routingNumber: "",
//         },
//       })
//     } else {
//       setFormData({
//         vendorName: "",
//         businessName: "",
//         email: "",
//         phone: "",
//         address: "",
//         businessType: "",
//         taxId: "",
//         status: "pending",
//         commission: 15,
//         bankDetails: {
//           accountName: "",
//           accountNumber: "",
//           bankName: "",
//           routingNumber: "",
//         },
//       })
//     }
//   }, [vendor])

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)

//     try {
//       const vendorData: Vendor = {
//         ...formData,
//         documents: {
//           businessLicense: "license_placeholder.pdf",
//           taxCertificate: "tax_placeholder.pdf",
//           identityProof: "id_placeholder.pdf",
//         },
//         rating: vendor?.rating || 0,
//         totalSales: vendor?.totalSales || 0,
//         joinedAt: vendor?.joinedAt || new Date().toISOString(),
//         lastActive: new Date().toISOString(),
//         isVerified: vendor?.isVerified || false,
//         vendor: null,
//       }

//       if (vendor?._id) {
//         await updateVendor(vendor._id, vendorData)
//       } else {
//         await signupVendor(vendorData) // ✅ use signup API
//       }

//       onOpenChange(false)
//     } catch (error) {
//       console.error("Error saving vendor:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>{vendor ? "Edit Vendor" : "Add New Vendor"}</DialogTitle>
//           <DialogDescription>
//             {vendor ? "Update vendor information" : "Register a new vendor"}
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Basic Information */}
//           <div className="space-y-4">
//             <h3 className="text-lg font-medium">Basic Information</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="vendorName">Contact Name</Label>
//                 <Input
//                   id="vendorName"
//                   value={formData.vendorName}
//                   onChange={(e) => setFormData({ ...formData, vendorName: e.target.value })}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="businessName">Business Name</Label>
//                 <Input
//                   id="businessName"
//                   value={formData.businessName}
//                   onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   value={formData.email}
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="phone">Phone</Label>
//                 <Input
//                   id="phone"
//                   value={formData.phone}
//                   onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                 />
//               </div>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="address">Address</Label>
//               <Textarea
//                 id="address"
//                 value={formData.address}
//                 onChange={(e) => setFormData({ ...formData, address: e.target.value })}
//               />
//             </div>
//           </div>

//           {/* Business Details */}
//           <div className="space-y-4">
//             <h3 className="text-lg font-medium">Business Details</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="businessType">Business Type</Label>
//                 <Select
//                   value={formData.businessType}
//                   onValueChange={(value) => setFormData({ ...formData, businessType: value })}
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select business type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Electronics">Electronics</SelectItem>
//                     <SelectItem value="Fashion">Fashion</SelectItem>
//                     <SelectItem value="Home">Home & Garden</SelectItem>
//                     <SelectItem value="Sports">Sports</SelectItem>
//                     <SelectItem value="Other">Other</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="taxId">Tax ID</Label>
//                 <Input
//                   id="taxId"
//                   value={formData.taxId}
//                   onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="commission">Commission %</Label>
//                 <Input
//                   id="commission"
//                   type="number"
//                   min="0"
//                   max="100"
//                   value={formData.commission}
//                   onChange={(e) =>
//                     setFormData({ ...formData, commission: Number(e.target.value) })
//                   }
//                   required
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="status">Status</Label>
//                 <Select
//                   value={formData.status}
//                   onValueChange={(value: any) => setFormData({ ...formData, status: value })}
//                 >
//                   <SelectTrigger>
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="pending">Pending</SelectItem>
//                     <SelectItem value="approved">Approved</SelectItem>
//                     <SelectItem value="rejected">Rejected</SelectItem>
//                     <SelectItem value="suspended">Suspended</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>
//           </div>

//           {/* Bank Details */}
//           <div className="space-y-4">
//             <h3 className="text-lg font-medium">Bank Details</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="accountName">Account Name</Label>
//                 <Input
//                   id="accountName"
//                   value={formData.bankDetails.accountName}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       bankDetails: { ...formData.bankDetails, accountName: e.target.value },
//                     })
//                   }
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="accountNumber">Account Number</Label>
//                 <Input
//                   id="accountNumber"
//                   value={formData.bankDetails.accountNumber}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       bankDetails: { ...formData.bankDetails, accountNumber: e.target.value },
//                     })
//                   }
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="bankName">Bank Name</Label>
//                 <Input
//                   id="bankName"
//                   value={formData.bankDetails.bankName}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       bankDetails: { ...formData.bankDetails, bankName: e.target.value },
//                     })
//                   }
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="routingNumber">Routing Number</Label>
//                 <Input
//                   id="routingNumber"
//                   value={formData.bankDetails.routingNumber}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       bankDetails: { ...formData.bankDetails, routingNumber: e.target.value },
//                     })
//                   }
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="flex justify-end gap-2">
//             <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={loading}>
//               {loading ? "Saving..." : vendor ? "Update Vendor" : "Register Vendor"}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   )
// }


// ------------1--------------------



"use client"

import type React from "react"
import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useVendorStore } from "@/store/vendor-store"
import type { Vendor } from "@/store/vendor-store"

interface VendorFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  vendor?: Vendor | null
}

export function VendorFormModal({ open, onOpenChange, vendor }: VendorFormModalProps) {
  const { signupVendor, updateVendor } = useVendorStore()
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    vendorName: "",
    businessName: "",
    email: "",
    password: "", // ✅ added password
    phone: "",
    address: "",
    businessType: "",
    taxId: "",
    status: "pending" as const,
    commission: 15,
    bankDetails: {
      accountName: "",
      accountNumber: "",
      bankName: "",
      routingNumber: "",
    },
  })

  useEffect(() => {
    if (vendor) {
      setFormData({
        vendorName: vendor.vendorName,
        businessName: vendor.businessName,
        email: vendor.email,
        password: "", // ✅ don't prefill password
        phone: vendor.phone || "",
        address: vendor.address || "",
        businessType: vendor.businessType || "",
        taxId: vendor.taxId || "",
        status: vendor.status || "pending",
        commission: vendor.commission,
        bankDetails: vendor.bankDetails || {
          accountName: "",
          accountNumber: "",
          bankName: "",
          routingNumber: "",
        },
      })
    } else {
      setFormData({
        vendorName: "",
        businessName: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        businessType: "",
        taxId: "",
        status: "pending",
        commission: 15,
        bankDetails: {
          accountName: "",
          accountNumber: "",
          bankName: "",
          routingNumber: "",
        },
      })
    }
  }, [vendor])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const vendorData: Vendor = {
        ...formData,
        documents: {
          businessLicense: "license_placeholder.pdf",
          taxCertificate: "tax_placeholder.pdf",
          identityProof: "id_placeholder.pdf",
        },
        rating: vendor?.rating || 0,
        totalSales: vendor?.totalSales || 0,
        joinedAt: vendor?.joinedAt || new Date().toISOString(),
        lastActive: new Date().toISOString(),
        isVerified: vendor?.isVerified || false,
        vendor: null,
      }

      if (vendor?._id) {
        await updateVendor(vendor._id, vendorData)
      } else {
        await signupVendor(vendorData)
      }

      onOpenChange(false)
    } catch (error) {
      console.error("Error saving vendor:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{vendor ? "Edit Vendor" : "Add New Vendor"}</DialogTitle>
          <DialogDescription>
            {vendor ? "Update vendor information" : "Register a new vendor"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vendorName">Contact Name</Label>
                <Input
                  id="vendorName"
                  value={formData.vendorName}
                  onChange={(e) => setFormData({ ...formData, vendorName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name</Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              {/* ✅ New Password field */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required={!vendor} // required only when creating new vendor
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>
          </div>

          {/* Business Details (unchanged) */}
                    {/* Business Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Business Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="businessType">Business Type</Label>
                <Select
                  value={formData.businessType}
                  onValueChange={(value) => setFormData({ ...formData, businessType: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Electronics">Electronics</SelectItem>
                    <SelectItem value="Fashion">Fashion</SelectItem>
                    <SelectItem value="Home">Home & Garden</SelectItem>
                    <SelectItem value="Sports">Sports</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="taxId">Tax ID</Label>
                <Input
                  id="taxId"
                  value={formData.taxId}
                  onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="commission">Commission %</Label>
                <Input
                  id="commission"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.commission}
                  onChange={(e) =>
                    setFormData({ ...formData, commission: Number(e.target.value) })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Bank Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Bank Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="accountName">Account Name</Label>
                <Input
                  id="accountName"
                  value={formData.bankDetails.accountName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bankDetails: { ...formData.bankDetails, accountName: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="accountNumber">Account Number</Label>
                <Input
                  id="accountNumber"
                  value={formData.bankDetails.accountNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bankDetails: { ...formData.bankDetails, accountNumber: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bankName">Bank Name</Label>
                <Input
                  id="bankName"
                  value={formData.bankDetails.bankName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bankDetails: { ...formData.bankDetails, bankName: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="routingNumber">Routing Number</Label>
                <Input
                  id="routingNumber"
                  value={formData.bankDetails.routingNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bankDetails: { ...formData.bankDetails, routingNumber: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : vendor ? "Update Vendor" : "Register Vendor"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
