"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import type { User } from "@/types/user"
import { MoreHorizontal, Edit, Eye, Trash2 } from "lucide-react"

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (user: User) => void
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  const getRoleBadgeVariant = (role: User["role"]) => {
    switch (role) {
      case "Admin":
        return "destructive"
      case "Manager":
        return "default"
      case "Employee":
        return "secondary"
      default:
        return "outline"
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-"
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No users found</p>
      </div>
    )
  }

  return (
    <div className="rounded-md border overflow-hidden">
      {/* Desktop / Tablet Table */}
      <div className="hidden sm:block overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[120px]">Name</TableHead>
              <TableHead className="min-w-[200px]">Email</TableHead>
              <TableHead className="min-w-[80px]">Role</TableHead>
              <TableHead className="min-w-[120px]">Phone</TableHead>
              <TableHead className="min-w-[100px]">Created</TableHead>
              <TableHead className="min-w-[110px]">Valid From</TableHead>
              <TableHead className="min-w-[110px]">Valid Till</TableHead>
              <TableHead className="w-[70px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">
                  <div className="truncate max-w-[120px]">{user.name}</div>
                </TableCell>
                <TableCell>
                  <div className="truncate max-w-[200px]">{user.email}</div>
                </TableCell>
                <TableCell>
                  <Badge variant={getRoleBadgeVariant(user.role)}>{user.role}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <div className="truncate max-w-[120px]">{user.phone}</div>
                </TableCell>
                <TableCell className="text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(user.validFrom)}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(user.validTill)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {/* <DropdownMenuItem onClick={() => onEdit(user)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem> */}
                      <DropdownMenuItem asChild>
                        <Link href={`/users/${user.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      {/* <DropdownMenuItem
                        onClick={() => onDelete(user)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem> */}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card Layout */}
      <div className="sm:hidden divide-y">
        {users.map((user) => (
          <div key={user.id} className="p-4 space-y-2">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <Badge variant={getRoleBadgeVariant(user.role)}>{user.role}</Badge>
            </div>
            <div className="text-sm text-gray-500">
              <p>📞 {user.phone}</p>
              <p>🗓 Issued: {formatDate(user.createdAt)}</p>
              <p>✅ Valid From: {formatDate(user.validFrom)}</p>
              <p>⏳ Valid Till: {formatDate(user.validTill)}</p>
            </div>
            <div className="flex gap-2">
              {/* <Button size="sm" variant="outline" onClick={() => onEdit(user)}>
                <Edit className="mr-1 h-4 w-4" /> Edit
              </Button> */}
              <Link href={`/users/${user.id}`}>
                <Button size="sm" variant="secondary">
                  <Eye className="mr-1 h-4 w-4" /> View
                </Button>
              </Link>
              {/* <Button
                size="sm"
                variant="destructive"
                onClick={() => onDelete(user)}
              >
                <Trash2 className="mr-1 h-4 w-4" /> Delete
              </Button> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
