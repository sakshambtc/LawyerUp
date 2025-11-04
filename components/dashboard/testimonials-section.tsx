"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Testimonial {
  id: string
  type: "client" | "lawyer"
  rating: number
  text: string
  category?: string
  expertise?: string
  date: string
}

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch("/testimonials.json")
        const data = await response.json()
        // Get random 3 testimonials
        const shuffled = data.testimonials.sort(() => 0.5 - Math.random())
        setTestimonials(shuffled.slice(0, 3))
      } catch (error) {
        console.error("Error fetching testimonials:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTestimonials()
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
          <Quote className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">What People Are Saying</h2>
        </div>
        <Button variant="ghost" size="sm">
          View All
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {testimonials.map((testimonial) => (
          <Card
            key={testimonial.id}
            className="p-6 hover:shadow-lg transition-all border-slate-200 bg-gradient-to-br from-white to-slate-50"
          >
            <div className="flex items-center justify-between mb-4">
              <Badge variant={testimonial.type === "client" ? "default" : "secondary"}>
                {testimonial.type === "client" ? "Client" : "Lawyer"}
              </Badge>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            <Quote className="w-8 h-8 text-blue-200 mb-3" />

            <p className="text-slate-700 text-sm leading-relaxed mb-4 line-clamp-4">"{testimonial.text}"</p>

            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{testimonial.category || testimonial.expertise}</span>
                <span>
                  {new Date(testimonial.date).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-slate-700 text-center">
          <strong>Anonymous & Verified:</strong> All testimonials are from real users. Personal details are kept
          confidential to protect privacy.
        </p>
      </div>
    </Card>
  )
}
