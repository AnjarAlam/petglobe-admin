"use client"

import type React from "react"

import { useEffect } from "react"
import { Sidebar } from "./sidebar"
import { useUserStore } from "@/store/user-store"
import { AuthGuard } from "@/components/auth-guard"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { initializeUsers } = useUserStore()

  useEffect(() => {
    // Initialize users data on app load
    initializeUsers()
  }, [initializeUsers])

  return (
      <div className="min-h-screen bg-background">
        <Sidebar />

        {/* Main Content */}
        <div className="lg:pl-64">
          <main className="py-6 px-4 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
  )
}
