export interface User {
  id: string
  name: string
  email: string
  role: "Admin" | "Employee" | "Manager"
  phone: string
  address: string
  createdAt: string
  updatedAt: string
  validFrom?: string
  validTill?: string
}

export interface AuthUser {
  email: string
  password: string
  name?: string
}

export interface LoginCredentials {
  email: string
  password: string
}
