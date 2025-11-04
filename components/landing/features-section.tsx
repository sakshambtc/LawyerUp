"use client"

import { Brain, Search, Shield, Zap, Users, DollarSign } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useEffect, useState, useRef } from "react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Matching",
    description: "Our intelligent system analyzes your case and matches you with the perfect lawyer for your needs.",
  },
  {
    icon: Search,
    title: "Easy Discovery",
    description: "Browse through verified lawyers with detailed profiles, ratings, and reviews from real clients.",
  },
  {
    icon: DollarSign,
    title: "Affordable Rates",
    description: "Connect with talented new lawyers offering competitive rates without compromising on quality.",
  },
  {
    icon: Shield,
    title: "Verified Professionals",
    description: "Every lawyer is thoroughly vetted and verified to ensure you get qualified legal assistance.",
  },
  {
    icon: Zap,
    title: "Quick Response",
    description: "Get responses from lawyers within hours, not days. Fast-track your legal matters.",
  },
  {
    icon: Users,
    title: "Social Proof",
    description: "See which lawyers your connections have worked with and read authentic testimonials.",
  },
]

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-20 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Everything You Need for Legal Success
          </h2>
          <p
            className={`text-lg text-muted-foreground text-pretty transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            A comprehensive platform designed to make legal help accessible, affordable, and efficient.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`p-6 sm:p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border-border/50 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
