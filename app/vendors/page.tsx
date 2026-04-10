// "use client"

// import { useEffect, useState } from "react"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { useVendorStore } from "@/store/ecommerce-store"
// import { VendorTable } from "@/components/vendors/vendor-table"
// import { VendorFormModal } from "@/components/vendors/vendor-form-modal"
// import { VendorDetailsModal } from "@/components/vendors/vendor-details-modal"
// import { DeleteVendorModal } from "@/components/vendors/delete-vendor-modal"
// import { Search, Plus, Users, Clock, CheckCircle, XCircle, AlertTriangle } from "lucide-react"
// import type { Vendor } from "@/types/ecommerce"

// export default function VendorsPage() {
//   const { vendors, loading, initializeVendors, approveVendor, rejectVendor, suspendVendor, getPendingVendors } =
//     useVendorStore()

//   const [searchTerm, setSearchTerm] = useState("")
//   const [selectedStatus, setSelectedStatus] = useState<string>("all")
//   const [showForm, setShowForm] = useState(false)
//   const [showDetails, setShowDetails] = useState(false)
//   const [showDelete, setShowDelete] = useState(false)
//   const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
//   const [editingVendor, setEditingVendor] = useState<Vendor | null>(null)

//   useEffect(() => {
//     initializeVendors()
//   }, [initializeVendors])

//   const filteredVendors = vendors.filter((vendor) => {
//     const matchesSearch =
//       vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       vendor.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       vendor.email.toLowerCase().includes(searchTerm.toLowerCase())

//     const matchesStatus = selectedStatus === "all" || vendor.status === selectedStatus

//     return matchesSearch && matchesStatus
//   })

//   const pendingVendors = getPendingVendors()
//   const approvedVendors = vendors.filter((v) => v.status === "approved")
//   const rejectedVendors = vendors.filter((v) => v.status === "rejected")
//   const suspendedVendors = vendors.filter((v) => v.status === "suspended")

//   const handleApprove = (vendorId: string) => {
//     approveVendor(vendorId)
//   }

//   const handleReject = (vendorId: string) => {
//     rejectVendor(vendorId)
//   }

//   const handleSuspend = (vendorId: string) => {
//     suspendVendor(vendorId)
//   }

//   const handleEdit = (vendor: Vendor) => {
//     setEditingVendor(vendor)
//     setShowForm(true)
//   }

//   const handleDelete = (vendor: Vendor) => {
//     setSelectedVendor(vendor)
//     setShowDelete(true)
//   }

//   const handleViewDetails = (vendor: Vendor) => {
//     setSelectedVendor(vendor)
//     setShowDetails(true)
//   }

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "approved":
//         return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
//       case "pending":
//         return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
//       case "rejected":
//         return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
//       case "suspended":
//         return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
//       default:
//         return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
//     }
//   }

//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case "approved":
//         return <CheckCircle className="h-4 w-4" />
//       case "pending":
//         return <Clock className="h-4 w-4" />
//       case "rejected":
//         return <XCircle className="h-4 w-4" />
//       case "suspended":
//         return <AlertTriangle className="h-4 w-4" />
//       default:
//         return <Users className="h-4 w-4" />
//     }
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Vendor Management</h1>
//           <p className="text-muted-foreground">Manage vendor applications, approvals, and business relationships</p>
//         </div>
//         <Button
//           onClick={() => {
//             setEditingVendor(null)
//             setShowForm(true)
//           }}
//         >
//           <Plus className="h-4 w-4 mr-2" />
//           Add Vendor
//         </Button>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
//             <Users className="h-4 w-4 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{vendors.length}</div>
//             <p className="text-xs text-muted-foreground">All registered vendors</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
//             <Clock className="h-4 w-4 text-yellow-600" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{pendingVendors.length}</div>
//             <p className="text-xs text-muted-foreground">Awaiting review</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Approved</CardTitle>
//             <CheckCircle className="h-4 w-4 text-green-600" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{approvedVendors.length}</div>
//             <p className="text-xs text-muted-foreground">Active vendors</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
//             <div className="h-4 w-4 text-muted-foreground">$</div>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">
//               ${approvedVendors.reduce((sum, v) => sum + v.totalSales, 0).toLocaleString()}
//             </div>
//             <p className="text-xs text-muted-foreground">From all vendors</p>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Search and Filters */}
//       <div className="flex flex-col sm:flex-row gap-4">
//         <div className="relative flex-1">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//           <Input
//             placeholder="Search vendors by name, business, or email..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10"
//           />
//         </div>
//         <Tabs value={selectedStatus} onValueChange={setSelectedStatus} className="w-auto">
//           <TabsList>
//             <TabsTrigger value="all">All</TabsTrigger>
//             <TabsTrigger value="pending">Pending</TabsTrigger>
//             <TabsTrigger value="approved">Approved</TabsTrigger>
//             <TabsTrigger value="rejected">Rejected</TabsTrigger>
//             <TabsTrigger value="suspended">Suspended</TabsTrigger>
//           </TabsList>
//         </Tabs>
//       </div>

//       {/* Vendor Table */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Vendors ({filteredVendors.length})</CardTitle>
//           <CardDescription>
//             {selectedStatus === "all" ? "All vendors in the system" : `Vendors with ${selectedStatus} status`}
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <VendorTable
//             vendors={filteredVendors}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//             onViewDetails={handleViewDetails}
//             onApprove={handleApprove}
//             onReject={handleReject}
//             onSuspend={handleSuspend}
//             getStatusColor={getStatusColor}
//             getStatusIcon={getStatusIcon}
//           />
//         </CardContent>
//       </Card>

//       {/* Modals */}
//       <VendorFormModal open={showForm} onOpenChange={setShowForm} vendor={editingVendor} />

//       <VendorDetailsModal
//         open={showDetails}
//         onOpenChange={setShowDetails}
//         vendor={selectedVendor}
//         onEdit={handleEdit}
//         onApprove={handleApprove}
//         onReject={handleReject}
//         onSuspend={handleSuspend}
//       />

//       <DeleteVendorModal open={showDelete} onOpenChange={setShowDelete} vendor={selectedVendor} />
//     </div>
//   )
// }

// ------------1--------------------

"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useVendorStore } from "@/store/vendor-store"; // make sure path matches
import { VendorTable } from "@/components/vendors/vendor-table";
import { VendorFormModal } from "@/components/vendors/vendor-form-modal";
import { VendorDetailsModal } from "@/components/vendors/vendor-details-modal";
import { DeleteVendorModal } from "@/components/vendors/delete-vendor-modal";
import { Search, Plus, Users, Clock, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import type { Vendor } from "@/store/vendor-store";

export default function VendorsPage() {
  const {
    vendors,
    loading,
    error,
    fetchVendors,
    approveVendor,
    rejectVendor,
    suspendVendor,
  } = useVendorStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);

  // ✅ Fetch vendors on mount
  useEffect(() => {
    fetchVendors();
  }, [fetchVendors]);

  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch =
      vendor.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = selectedStatus === "all" || vendor.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const pendingVendors = vendors.filter((v) => v.status === "pending");
  const approvedVendors = vendors.filter((v) => v.status === "approved");
  const rejectedVendors = vendors.filter((v) => v.status === "rejected");
  const suspendedVendors = vendors.filter((v) => v.status === "suspended");

  const handleApprove = (vendorId: string) => approveVendor?.(vendorId);
  const handleReject = (vendorId: string) => rejectVendor?.(vendorId);
  const handleSuspend = (vendorId: string) => suspendVendor?.(vendorId);

  const handleEdit = (vendor: Vendor) => {
    setEditingVendor(vendor);
    setShowForm(true);
  };

  const handleDelete = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setShowDelete(true);
  };

  const handleViewDetails = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setShowDetails(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300";
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300";
      case "suspended":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "rejected":
        return <XCircle className="h-4 w-4" />;
      case "suspended":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  if (loading) return <p className="text-center py-8">Loading vendors...</p>;
  if (error) return <p className="text-center py-8 text-red-500">{error}</p>;

  return (
    <div className="space-y-6">
      {/* Your existing page JSX */}
            {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Vendor Management</h1>
          <p className="text-muted-foreground">Manage vendor applications, approvals, and business relationships</p>
        </div>
        <Button
          onClick={() => {
            setEditingVendor(null)
            setShowForm(true)
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Vendor
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vendors.length}</div>
            <p className="text-xs text-muted-foreground">All registered vendors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingVendors.length}</div>
            <p className="text-xs text-muted-foreground">Awaiting review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{approvedVendors.length}</div>
            <p className="text-xs text-muted-foreground">Active vendors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <div className="h-4 w-4 text-muted-foreground">$</div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${approvedVendors.reduce((sum, v) => sum + v.totalSales, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">From all vendors</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search vendors by name, business, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Tabs value={selectedStatus} onValueChange={setSelectedStatus} className="w-auto">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
            <TabsTrigger value="suspended">Suspended</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <VendorTable
        vendors={filteredVendors}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onViewDetails={handleViewDetails}
        onApprove={handleApprove}
        onReject={handleReject}
        onSuspend={handleSuspend}
        getStatusColor={getStatusColor}z
        getStatusIcon={getStatusIcon}
      />
      <VendorFormModal open={showForm} onOpenChange={setShowForm} vendor={editingVendor} />
      <VendorDetailsModal
        open={showDetails}
        onOpenChange={setShowDetails}
        vendor={selectedVendor}
        onEdit={handleEdit}
        onApprove={handleApprove}
        onReject={handleReject}
        onSuspend={handleSuspend}
      />
      <DeleteVendorModal open={showDelete} onOpenChange={setShowDelete} vendor={selectedVendor} />
    </div>
  );
}
