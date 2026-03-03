import React, { createContext, useContext, useEffect, useState } from "react"
import { AuthState, LogInRequest } from "../models/auth.models"
import { authService } from "../services/auth.service"

type AuthContextType = AuthState & {
  onRefresh: () => Promise<void>
  login: (dto: LogInRequest) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    status: "loading",
    user: null,
  })

  useEffect(() => {
    ;(async () => {
      try {
        const user = await new Promise((resolve) => setTimeout(resolve, 2000)).then(() =>
          authService.getSession(),
        )
        setState({ status: "authenticated", user })
      } catch {
        setState({ status: "unauthenticated", user: null })
      }
    })()
  }, [])

  const login = async (dto: LogInRequest) => {
    try {
      setState({ status: "loading", user: null })
      const user = await authService.login(dto)
      setState({ status: "authenticated", user })
    } catch (error: any) {
      console.log("Login failed:", error)
      setState({ status: "unauthenticated", user: null })
      throw error instanceof Error ? error : new Error("Login failed")
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      console.log("Logout failed:", error)
    }
    setState({ status: "unauthenticated", user: null })
  }

  const onRefresh = async () => {
    try {
      setState((prev) => ({ ...prev, status: "loading" }))
      const user = await authService.getSession()
      setState({ status: "authenticated", user })
    } catch {
      setState({ status: "unauthenticated", user: null })
    }
  }

  return (
    <AuthContext.Provider value={{ ...state, onRefresh, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
