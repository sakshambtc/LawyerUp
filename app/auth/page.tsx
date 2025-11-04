"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Scale, ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login")
  const [userType, setUserType] = useState<"client" | "lawyer">("client")
  const [isLoading, setIsLoading] = useState(false)
  const { login, signup } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let success = false

      if (mode === "login") {
        success = await login(formData.email, formData.password, userType)
      } else {
        success = await signup(formData.email, formData.password, formData.name, formData.phone, userType)
      }

      if (success) {
        toast({
          title: mode === "login" ? "Welcome back!" : "Account created!",
          description:
            mode === "login" ? "You have successfully logged in." : "Your account has been created successfully.",
        })

        // Redirect based on user type
        if (userType === "client") {
          router.push("/dashboard")
        } else {
          router.push("/lawyer-dashboard")
        }
      } else {
        toast({
          title: "Authentication failed",
          description: "Invalid credentials. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="hidden lg:block space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-900 hover:text-slate-700 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to home</span>
          </Link>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900">LawyerUp</h1>
            </div>

            <h2 className="text-4xl font-bold text-slate-900 leading-tight">Your legal journey starts here</h2>

            <p className="text-lg text-slate-600 leading-relaxed">
              Connect with experienced lawyers who understand your needs and budget. Get professional legal help without
              breaking the bank.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="space-y-1">
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-slate-600">Active Lawyers</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-blue-600">10k+</div>
              <div className="text-sm text-slate-600">Cases Resolved</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-blue-600">4.9</div>
              <div className="text-sm text-slate-600">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Right side - Auth Form */}
        <Card className="p-8 shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <div className="lg:hidden mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-900 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back to home</span>
            </Link>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900">
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h3>
              <p className="text-slate-600">
                {mode === "login"
                  ? "Enter your credentials to access your account"
                  : "Sign up to get started with LawyerUp"}
              </p>
            </div>

            {/* User Type Selection */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setUserType("client")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  userType === "client" ? "border-blue-600 bg-blue-50" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="text-sm font-semibold text-slate-900">I'm a Client</div>
                <div className="text-xs text-slate-600 mt-1">Looking for legal help</div>
              </button>
              <button
                type="button"
                onClick={() => setUserType("lawyer")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  userType === "lawyer" ? "border-blue-600 bg-blue-50" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="text-sm font-semibold text-slate-900">I'm a Lawyer</div>
                <div className="text-xs text-slate-600 mt-1">Offering legal services</div>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="h-11"
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="h-11"
                />
              </div>

              {mode === "login" && userType === "client" && (
                <div className="text-sm text-slate-600 bg-blue-50 p-3 rounded-lg">
                  <strong>Demo credentials:</strong> john.doe@example.com / password123
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {mode === "login" ? "Signing in..." : "Creating account..."}
                  </>
                ) : mode === "login" ? (
                  "Sign in"
                ) : (
                  "Create account"
                )}
              </Button>
            </form>

            <div className="text-center text-sm">
              <span className="text-slate-600">
                {mode === "login" ? "Don't have an account? " : "Already have an account? "}
              </span>
              <button
                type="button"
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                {mode === "login" ? "Sign up" : "Sign in"}
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
