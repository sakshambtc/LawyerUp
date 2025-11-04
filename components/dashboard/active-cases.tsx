"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

interface Job {
  id: string
  lawyerName: string | null
  lawyerAvatar: string | null
  title: string
  category: string
  status: string
  createdAt: string
  nextMeeting?: string
}

export function ActiveCases() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("/jobs.json")
        const data = await response.json()
        const userJobs = data.jobs.filter(
          (job: any) => job.clientId === user?.id && (job.status === "in-progress" || job.status === "pending"),
        )
        setJobs(userJobs)
      } catch (error) {
        console.error("Error fetching jobs:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (user) {
      fetchJobs()
    }
  }, [user])

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-slate-200 rounded w-1/4"></div>
          <div className="h-20 bg-slate-200 rounded"></div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">Active Cases</h2>
        <Link href="/dashboard/jobs">
          <Button variant="ghost" size="sm">
            View All
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>

      {jobs.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No active cases</h3>
          <p className="text-slate-600 mb-4">Start by finding a lawyer or using our AI match feature</p>
          <Link href="/dashboard/ai-match">
            <Button>Get Started</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all"
            >
              {job.lawyerAvatar ? (
                <Avatar className="w-12 h-12">
                  <AvatarImage src={job.lawyerAvatar || "/placeholder.svg"} />
                  <AvatarFallback>{job.lawyerName?.charAt(0)}</AvatarFallback>
                </Avatar>
              ) : (
                <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-slate-400" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-slate-900 truncate">{job.title}</h3>
                  <Badge variant={job.status === "in-progress" ? "default" : "secondary"}>
                    {job.status === "in-progress" ? "In Progress" : "Pending"}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600">
                  {job.lawyerName ? `With ${job.lawyerName}` : "Awaiting lawyer assignment"} • {job.category}
                </p>
              </div>

              <Button variant="ghost" size="sm">
                View Details
              </Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
