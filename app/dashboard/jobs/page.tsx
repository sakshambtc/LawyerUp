"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Clock,
  DollarSign,
  Star,
  MessageSquare,
  FileText,
  CheckCircle2,
  AlertCircle,
  Plus,
} from "lucide-react"
import Link from "next/link"

interface Job {
  id: string
  clientId: string
  lawyerId: string | null
  lawyerName: string | null
  lawyerAvatar: string | null
  title: string
  category: string
  description: string
  status: "pending" | "in-progress" | "completed"
  createdAt: string
  completedAt: string | null
  budget: number
  amountPaid: number
  rating: number | null
  review: string | null
  nextMeeting?: string
}

export default function JobsPage() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("/jobs.json")
        const data = await response.json()
        const userJobs = data.jobs.filter((job: Job) => job.clientId === user?.id)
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

  const getFilteredJobs = (status?: string) => {
    if (!status || status === "all") return jobs
    return jobs.filter((job) => job.status === status)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200"
      case "in-progress":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />
      case "in-progress":
        return <Clock className="w-4 h-4" />
      case "pending":
        return <AlertCircle className="w-4 h-4" />
      default:
        return null
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <DashboardHeader />
        <div className="flex">
          <DashboardNav />
          <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          </main>
        </div>
      </div>
    )
  }

  const pendingJobs = getFilteredJobs("pending")
  const inProgressJobs = getFilteredJobs("in-progress")
  const completedJobs = getFilteredJobs("completed")

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />
      <div className="flex">
        <DashboardNav />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Your Jobs</h1>
                <p className="text-slate-600 mt-2">Manage and track all your legal matters</p>
              </div>
              <Link href="/dashboard/post-job">
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Post New Job
                </Button>
              </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Total Jobs</span>
                  <FileText className="w-5 h-5 text-slate-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{jobs.length}</div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">In Progress</span>
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600">{inProgressJobs.length}</div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Completed</span>
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600">{completedJobs.length}</div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Total Spent</span>
                  <DollarSign className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600">
                  ₹{jobs.reduce((sum, job) => sum + job.amountPaid, 0).toLocaleString()}
                </div>
              </Card>
            </div>

            {/* Jobs List */}
            <Card className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-6">
                  <TabsTrigger value="all">All Jobs ({jobs.length})</TabsTrigger>
                  <TabsTrigger value="pending">Pending ({pendingJobs.length})</TabsTrigger>
                  <TabsTrigger value="in-progress">In Progress ({inProgressJobs.length})</TabsTrigger>
                  <TabsTrigger value="completed">Completed ({completedJobs.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                  {jobs.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FileText className="w-8 h-8 text-slate-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">No jobs yet</h3>
                      <p className="text-slate-600 mb-4">Start by posting a job or finding a lawyer</p>
                      <Link href="/dashboard/ai-match">
                        <Button>Get Started</Button>
                      </Link>
                    </div>
                  ) : (
                    getFilteredJobs("all").map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        getStatusColor={getStatusColor}
                        getStatusIcon={getStatusIcon}
                        formatDate={formatDate}
                      />
                    ))
                  )}
                </TabsContent>

                <TabsContent value="pending" className="space-y-4">
                  {pendingJobs.length === 0 ? (
                    <EmptyState status="pending" />
                  ) : (
                    pendingJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        getStatusColor={getStatusColor}
                        getStatusIcon={getStatusIcon}
                        formatDate={formatDate}
                      />
                    ))
                  )}
                </TabsContent>

                <TabsContent value="in-progress" className="space-y-4">
                  {inProgressJobs.length === 0 ? (
                    <EmptyState status="in-progress" />
                  ) : (
                    inProgressJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        getStatusColor={getStatusColor}
                        getStatusIcon={getStatusIcon}
                        formatDate={formatDate}
                      />
                    ))
                  )}
                </TabsContent>

                <TabsContent value="completed" className="space-y-4">
                  {completedJobs.length === 0 ? (
                    <EmptyState status="completed" />
                  ) : (
                    completedJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        getStatusColor={getStatusColor}
                        getStatusIcon={getStatusIcon}
                        formatDate={formatDate}
                      />
                    ))
                  )}
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

function JobCard({
  job,
  getStatusColor,
  getStatusIcon,
  formatDate,
}: {
  job: Job
  getStatusColor: (status: string) => string
  getStatusIcon: (status: string) => React.ReactNode
  formatDate: (date: string) => string
}) {
  return (
    <div className="p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all bg-white">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
            <Badge className={`${getStatusColor(job.status)} border`}>
              {getStatusIcon(job.status)}
              <span className="ml-1 capitalize">{job.status.replace("-", " ")}</span>
            </Badge>
          </div>
          <p className="text-sm text-slate-600 mb-3">{job.description}</p>
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Posted {formatDate(job.createdAt)}
            </div>
            <div className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              {job.category}
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              Budget: ₹{job.budget.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {job.lawyerName && (
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={job.lawyerAvatar || "/placeholder.svg"} />
              <AvatarFallback>{job.lawyerName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold text-slate-900">{job.lawyerName}</div>
              <div className="text-sm text-slate-600">Assigned Lawyer</div>
            </div>
          </div>
          {job.nextMeeting && (
            <div className="text-right">
              <div className="text-sm font-semibold text-slate-900">Next Meeting</div>
              <div className="text-sm text-slate-600">{formatDate(job.nextMeeting)}</div>
            </div>
          )}
        </div>
      )}

      {job.status === "completed" && job.rating && (
        <div className="p-4 bg-green-50 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < job.rating! ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-900">Your Review</span>
          </div>
          {job.review && <p className="text-sm text-slate-600 italic">"{job.review}"</p>}
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          {job.status === "completed" && (
            <div className="text-sm">
              <span className="text-slate-600">Paid: </span>
              <span className="font-semibold text-green-600">₹{job.amountPaid.toLocaleString()}</span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {job.status === "in-progress" && (
            <Button variant="outline" size="sm">
              <MessageSquare className="w-4 h-4 mr-2" />
              Message Lawyer
            </Button>
          )}
          <Button size="sm" variant={job.status === "pending" ? "default" : "outline"}>
            View Details
          </Button>
        </div>
      </div>
    </div>
  )
}

function EmptyState({ status }: { status: string }) {
  const messages = {
    pending: {
      title: "No pending jobs",
      description: "All your jobs have been assigned to lawyers",
    },
    "in-progress": {
      title: "No active jobs",
      description: "You don't have any jobs currently in progress",
    },
    completed: {
      title: "No completed jobs",
      description: "Your completed jobs will appear here",
    },
  }

  const message = messages[status as keyof typeof messages]

  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <FileText className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{message.title}</h3>
      <p className="text-slate-600">{message.description}</p>
    </div>
  )
}
