"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { ActiveCases } from "@/components/dashboard/active-cases"
import { RecommendedLawyers } from "@/components/dashboard/recommended-lawyers"
import { TestimonialsSection } from "@/components/dashboard/testimonials-section"

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />
      <div className="flex">
        <DashboardNav />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user.name}</h1>
              <p className="text-slate-600 mt-2">Here's what's happening with your legal matters today.</p>
            </div>

            <QuickActions />
            <ActiveCases />
            <RecommendedLawyers />
            <TestimonialsSection />
          </div>
        </main>
      </div>
    </div>
  )
}
