"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type UserType = "client" | "lawyer"

interface User {
  id: string
  email: string
  name: string
  phone: string
  avatar: string
  type: UserType
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string, type: UserType) => Promise<boolean>
  signup: (email: string, password: string, name: string, phone: string, type: UserType) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, type: UserType): Promise<boolean> => {
    try {
      console.log("[v0] Login attempt:", { email, password, type })

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      const response = await fetch(`/users.json?t=${Date.now()}`)
      console.log("[v0] Fetch response status:", response.status)

      if (!response.ok) {
        console.error("[v0] Failed to fetch users data")
        return false
      }

      const data = await response.json()
      console.log("[v0] Users data loaded:", data)
      console.log("[v0] Looking for user type:", type)

      const users = type === "client" ? data.clients : data.lawyers
      console.log("[v0] Users array:", users)
      console.log("[v0] Searching for email:", email, "password:", password)

      const foundUser = users?.find((u: any) => {
        console.log("[v0] Checking user:", u.email, "===", email, "?", u.email === email)
        console.log("[v0] Checking password:", u.password, "===", password, "?", u.password === password)
        return u.email === email && u.password === password
      })

      console.log("[v0] Found user:", foundUser)

      if (foundUser) {
        console.log("[v0] User found, logging in")
        const userData: User = {
          id: foundUser.id,
          email: foundUser.email,
          name: foundUser.name,
          phone: foundUser.phone,
          avatar: foundUser.avatar,
          type,
        }
        setUser(userData)
        localStorage.setItem("user", JSON.stringify(userData))
        return true
      }
      console.log("[v0] User not found or invalid credentials")
      return false
    } catch (error) {
      console.error("[v0] Login error:", error)
      return false
    }
  }

  const signup = async (
    email: string,
    password: string,
    name: string,
    phone: string,
    type: UserType,
  ): Promise<boolean> => {
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // In a real app, this would create a new user in the database
      const newUser: User = {
        id: `${type}-${Date.now()}`,
        email,
        name,
        phone,
        avatar: `/placeholder.svg?height=100&width=100&query=professional+person`,
        type,
      }

      setUser(newUser)
      localStorage.setItem("user", JSON.stringify(newUser))
      return true
    } catch (error) {
      console.error("Signup error:", error)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
