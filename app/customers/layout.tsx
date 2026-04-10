import type React from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <> <DashboardLayout>{children}</DashboardLayout></>
}
