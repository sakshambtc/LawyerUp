"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowRight, TrendingUp } from "lucide-react"
import Link from "next/link"

interface Lawyer {
  id: string
  name: string
  avatar: string
  title: string
  rating: number
  reviewCount: number
  hourlyRate: number
  expertise: string[]
}

export function RecommendedLawyers() {
  const [lawyers, setLawyers] = useState<Lawyer[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchLawyers = async () => {
      try {
        const response = await fetch("/lawyers.json")
        const data = await response.json()
        // Get top 3 lawyers by rating
        const topLawyers = data.lawyers.sort((a: any, b: any) => b.rating - a.rating).slice(0, 3)
        setLawyers(topLawyers)
      } catch (error) {
        console.error("Error fetching lawyers:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLawyers()
  }, [])

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-slate-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 bg-slate-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">Recommended for You</h2>
        </div>
        <Link href="/dashboard/find-lawyers">
          <Button variant="ghost" size="sm">
            View All
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {lawyers.map((lawyer) => (
          <Card key={lawyer.id} className="p-4 hover:shadow-lg transition-all border-slate-200">
            <div className="flex flex-col items-center text-center">
              <Avatar className="w-20 h-20 mb-3">
                <AvatarImage src={lawyer.avatar || "/placeholder.svg"} />
                <AvatarFallback>{lawyer.name.charAt(0)}</AvatarFallback>
              </Avatar>

              <h3 className="font-semibold text-slate-900 mb-1">{lawyer.name}</h3>
              <p className="text-sm text-slate-600 mb-3">{lawyer.title}</p>

              <div className="flex items-center gap-1 mb-3">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-slate-900">{lawyer.rating}</span>
                <span className="text-sm text-slate-600">({lawyer.reviewCount})</span>
              </div>

              <div className="flex flex-wrap gap-1 justify-center mb-4">
                {lawyer.expertise.slice(0, 2).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="text-sm text-slate-600 mb-4">
                <span className="font-semibold text-slate-900">₹{lawyer.hourlyRate}/hr</span>
              </div>

              <Link href={`/dashboard/find-lawyers?lawyer=${lawyer.id}`} className="w-full">
                <Button className="w-full" size="sm">
                  View Profile
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  )
}
