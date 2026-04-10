import { create } from "zustand"
import type { AuthUser, LoginCredentials } from "@/types/user"
import { defaultCredentials } from "@/data/mockData"

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => Promise<boolean>
  signup: (userData: AuthUser) => Promise<boolean>
  logout: () => void
  initialize: () => void
}

export const useAuthStore = create<AuthState>((set) => ({ 
  user: null,
  isAuthenticated: false,

  initialize: () => {
    try {
      const authData = localStorage.getItem("auth-storage")
      if (authData) {
        const parsed = JSON.parse(authData)
        if (parsed.state?.user && parsed.state?.isAuthenticated) {
          set({
            user: parsed.state.user,
            isAuthenticated: true,
          })
          document.cookie = `auth-token=authenticated; path=/; max-age=86400`
        }
      }
    } catch (error) {
      console.error("Auth initialization error:", error)
    }
  },

  login: async (credentials: LoginCredentials) => {
    try {
      const storedUsers = JSON.parse(localStorage.getItem("registered-users") || "[]")
      const isValidUser =
        (credentials.email === defaultCredentials.email &&
          credentials.password === defaultCredentials.password) ||
        storedUsers.some(
          (user: AuthUser) => user.email === credentials.email && user.password === credentials.password
        )

      if (isValidUser) {
        const user =
          storedUsers.find((u: AuthUser) => u.email === credentials.email) || {
            id: "1",
            email: credentials.email,
            name: credentials.email === defaultCredentials.email ? "Admin User" : "User",
            role: credentials.email === defaultCredentials.email ? "admin" : "user",
            phone: "",
            address: "",
            password: credentials.password,
          }

        set({ user, isAuthenticated: true })

        localStorage.setItem(
          "auth-storage",
          JSON.stringify({
            state: { user, isAuthenticated: true },
          })
        )

        document.cookie = `auth-token=authenticated; path=/; max-age=86400`
        return true
      }
      return false
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  },

  signup: async (userData: AuthUser) => {
    try {
      const storedUsers = JSON.parse(localStorage.getItem("registered-users") || "[]")

      if (storedUsers.some((user: AuthUser) => user.email === userData.email)) {
        return false
      }

      const newUser = { ...userData, id: Date.now().toString() }
      const newUsers = [...storedUsers, newUser]
      localStorage.setItem("registered-users", JSON.stringify(newUsers))

      set({ user: newUser, isAuthenticated: true })

      localStorage.setItem(
        "auth-storage",
        JSON.stringify({
          state: { user: newUser, isAuthenticated: true },
        })
      )

      document.cookie = `auth-token=authenticated; path=/; max-age=86400`
      return true
    } catch (error) {
      console.error("Signup error:", error)
      return false
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
    localStorage.removeItem("auth-storage")
    document.cookie = `auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`
  },
}))
