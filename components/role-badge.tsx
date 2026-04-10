import { cn } from "@/lib/utils"

interface RoleBadgeProps {
  role: "Admin" | "Manager" | "User"
}

export function RoleBadge({ role }: RoleBadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", {
        "bg-red-600 text-white": role === "Admin",
        "bg-gray-200 text-gray-900": role === "Manager",
        "bg-gray-600 text-gray-200": role === "User",
      })}
    >
      {role}
    </span>
  )
}
