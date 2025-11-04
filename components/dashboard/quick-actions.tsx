"use client"

import { Card } from "@/components/ui/card"
import { Sparkles, Search, FileText, MessageSquare } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    title: "AI Lawyer Match",
    description: "Get personalized recommendations",
    icon: Sparkles,
    href: "/dashboard/ai-match",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Find Lawyers",
    description: "Browse our directory",
    icon: Search,
    href: "/dashboard/find-lawyers",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Post a Job",
    description: "Describe your legal need",
    icon: FileText,
    href: "/dashboard/ai-match",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Messages",
    description: "Chat with your lawyers",
    icon: MessageSquare,
    href: "/dashboard/messages",
    gradient: "from-orange-500 to-red-500",
  },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <Link key={action.title} href={action.href}>
            <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group border-slate-200">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">{action.title}</h3>
              <p className="text-sm text-slate-600">{action.description}</p>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
