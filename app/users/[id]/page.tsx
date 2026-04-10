"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useUserStore } from "@/store/user-store"
import { downloadElementAsImage, generateCardFilename } from "@/utils/card-download"
import type { User } from "@/types/user"
import { ArrowLeft, Download, UserIcon } from "lucide-react"
import { QRCodeSVG } from "qrcode.react"

export default function UserIdCardPage() {
  const params = useParams()
  const router = useRouter()
  const { getUserById } = useUserStore()
  const [user, setUser] = useState<User | null>(null)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    if (params.id) {
      const foundUser = getUserById(params.id as string)
      setUser(foundUser || null)
    }
  }, [params.id, getUserById])

  const handleDownload = async () => {
    if (!user) return
    setDownloading(true)
    try {
      const filename = generateCardFilename(user.name)
      await downloadElementAsImage("id-card", filename)
    } catch (error) {
      console.error("Failed to download ID card:", error)
    } finally {
      setDownloading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getRoleColor = (role: User["role"]) => {
    switch (role) {
      case "Admin":
        return "bg-red-500"
      case "Manager":
        return "bg-blue-500"
      case "Employee":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  if (!user) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
        <div className="text-center py-8">
          <p className="text-muted-foreground">User not found</p>
        </div>
      </div>
    )
  }

  const qrData = JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    validfrom: user.validFrom,
    validtill: user.validTill,
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.back()} className="flex-shrink-0">
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Back to Users</span>
            <span className="sm:hidden">Back</span>
          </Button>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold truncate">ID Card</h1>
            <p className="text-muted-foreground truncate">{user.name}</p>
          </div>
        </div>
        <Button onClick={handleDownload} disabled={downloading} className="gap-2 flex-shrink-0">
          <Download className="h-4 w-4" />
          {downloading ? "Downloading..." : "Download Card"}
        </Button>
      </div>

      {/* ID Card */}
      <div className="flex justify-center px-4">
        <div
          id="id-card"
          className="bg-white text-black p-6 sm:p-8 rounded-lg shadow-lg border-2 border-gray-200 w-full max-w-md sm:max-w-lg"
          style={{
            maxWidth: "400px",
            minHeight: "250px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          {/* Card Header */}
          <div className="flex items-center justify-between mb-4 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {/* Logo */}
              <img
                src="/images/secrlogo.png"
                alt="SECR Logo"
                className="h-10 w-10 object-contain flex-shrink-0"
              />
              <div className="min-w-0">
                <h2 className="text-sm sm:text-lg font-bold text-gray-800 truncate">ID Card</h2>
                <p className="text-xs text-gray-600">Employee ID Card</p>
              </div>
            </div>
            <div
              className={`px-2 py-1 rounded text-xs font-semibold text-white flex-shrink-0 ${getRoleColor(user.role)}`}
            >
              {user.role.toUpperCase()}
            </div>
          </div>

          {/* Card Content */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* User Info */}
            <div className="flex-1 min-w-0">
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Full Name</p>
                  <p className="font-semibold text-gray-800 text-sm sm:text-base truncate">{user.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                  <p className="text-xs sm:text-sm text-gray-700 truncate">{user.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                  <p className="text-xs sm:text-sm text-gray-700">{user.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">ID</p>
                  <p className="text-xs sm:text-sm font-mono text-gray-700">#{user.id}</p>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center justify-center flex-shrink-0">
              <QRCodeSVG value={qrData} size={60} level="M" includeMargin={false} className="sm:w-20 sm:h-20" />
              <p className="text-xs text-gray-500 mt-1">Scan for details</p>
            </div>
          </div>

          {/* Card Footer */}
<div className="mt-4 pt-2 border-t border-gray-200 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
    {/* <p className="text-xs text-gray-500">
      Issued: {formatDate(user.createdAt)}
    </p> */}
    <p className="text-xs text-gray-500">
      Valid From: {formatDate(user.validFrom)}
    </p>
    <p className="text-xs text-gray-500">
      Valid Till: {formatDate(user.validTill)}
    </p>
  </div>
  <div className="text-xs text-gray-400">Valid ID Card</div>
</div>

        </div>
      </div>

      {/* User Details Card */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <h3 className="text-lg font-semibold mb-4">User Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="font-medium break-words">{user.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email Address</p>
              <p className="font-medium break-all">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium">{user.role}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phone Number</p>
              <p className="font-medium">{user.phone}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="font-medium break-words">{user.address}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Created</p>
              <p className="font-medium">{formatDate(user.createdAt)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Last Updated</p>
              <p className="font-medium">{formatDate(user.updatedAt)}</p>
            </div>
            <div>
                  <p className="text-sm text-muted-foreground"> Valid From:</p>
                  <p className="font-medium">{formatDate(user.validFrom)}  </p>
            </div>
            <div>
                  <p className="text-sm text-muted-foreground"> Valid From:</p>
                  <p className="font-medium">{formatDate(user.validTill)}  </p>
            </div>


           
          </div>
        </CardContent>
      </Card>

      {/* QR Code Information */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <h3 className="text-lg font-semibold mb-4">QR Code Information</h3>
          <p className="text-sm text-muted-foreground mb-2">The QR code contains the following user information:</p>
          <div className="bg-muted p-4 rounded-lg overflow-hidden">
            <pre className="text-xs overflow-x-auto whitespace-pre-wrap break-all">
              {JSON.stringify(JSON.parse(qrData), null, 2)}
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
