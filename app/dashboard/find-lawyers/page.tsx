"use client"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Star, Clock, CheckCircle2, Filter, X, MessageSquare, TrendingUp, Users } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface Lawyer {
  id: string
  name: string
  avatar: string
  title: string
  experience: string
  rating: number
  reviewCount: number
  hourlyRate: number
  expertise: string[]
  bio: string
  responseTime: string
  successRate: number
  casesHandled: number
  availability: string
  friendsWorkedWith: Array<{
    name: string
    avatar: string
    case: string
  }>
}

const expertiseOptions = [
  "Family Law",
  "Employment Law",
  "Contract Law",
  "Real Estate",
  "Immigration",
  "Personal Injury",
]

function FindLawyersContent() {
  const searchParams = useSearchParams()
  const selectedLawyerId = searchParams.get("lawyer")

  const [lawyers, setLawyers] = useState<Lawyer[]>([])
  const [filteredLawyers, setFilteredLawyers] = useState<Lawyer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null)

  const [filters, setFilters] = useState({
    expertise: [] as string[],
    maxRate: 8000, // Updated default max rate to rupees
    minRating: 0,
    availability: "all",
    sortBy: "rating",
  })

  useEffect(() => {
    const fetchLawyers = async () => {
      try {
        const response = await fetch("/lawyers.json")
        const data = await response.json()
        setLawyers(data.lawyers)
        setFilteredLawyers(data.lawyers)

        // If there's a selected lawyer ID, open their profile
        if (selectedLawyerId) {
          const lawyer = data.lawyers.find((l: Lawyer) => l.id === selectedLawyerId)
          if (lawyer) {
            setSelectedLawyer(lawyer)
          }
        }
      } catch (error) {
        console.error("Error fetching lawyers:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLawyers()
  }, [selectedLawyerId])

  useEffect(() => {
    let result = [...lawyers]

    // Search filter
    if (searchQuery) {
      result = result.filter(
        (lawyer) =>
          lawyer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lawyer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lawyer.expertise.some((e) => e.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Expertise filter
    if (filters.expertise.length > 0) {
      result = result.filter((lawyer) => filters.expertise.some((exp) => lawyer.expertise.includes(exp)))
    }

    // Rate filter
    result = result.filter((lawyer) => lawyer.hourlyRate <= filters.maxRate)

    // Rating filter
    result = result.filter((lawyer) => lawyer.rating >= filters.minRating)

    // Availability filter
    if (filters.availability !== "all") {
      result = result.filter((lawyer) => lawyer.availability.toLowerCase() === filters.availability.toLowerCase())
    }

    // Sort
    switch (filters.sortBy) {
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "price-low":
        result.sort((a, b) => a.hourlyRate - b.hourlyRate)
        break
      case "price-high":
        result.sort((a, b) => b.hourlyRate - a.hourlyRate)
        break
      case "experience":
        result.sort((a, b) => Number.parseFloat(b.experience) - Number.parseFloat(a.experience))
        break
    }

    setFilteredLawyers(result)
  }, [searchQuery, filters, lawyers])

  const toggleExpertise = (expertise: string) => {
    setFilters((prev) => ({
      ...prev,
      expertise: prev.expertise.includes(expertise)
        ? prev.expertise.filter((e) => e !== expertise)
        : [...prev.expertise, expertise],
    }))
  }

  const clearFilters = () => {
    setFilters({
      expertise: [],
      maxRate: 8000, // Updated default max rate to rupees
      minRating: 0,
      availability: "all",
      sortBy: "rating",
    })
    setSearchQuery("")
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Find Your Perfect Lawyer</h1>
        <p className="text-slate-600">Browse our directory of experienced lawyers ready to help</p>
      </div>

      {/* Search and Filter Bar */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search by name, expertise, or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2">
            <Select value={filters.sortBy} onValueChange={(value) => setFilters({ ...filters, sortBy: value })}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="experience">Most Experience</SelectItem>
              </SelectContent>
            </Select>

            <Button variant={showFilters ? "default" : "outline"} onClick={() => setShowFilters(!showFilters)}>
              <Filter className="w-4 h-4 mr-2" />
              Filters
              {(filters.expertise.length > 0 || filters.maxRate < 8000 || filters.minRating > 0) && (
                <Badge className="ml-2 bg-blue-600">
                  {filters.expertise.length + (filters.maxRate < 8000 ? 1 : 0) + (filters.minRating > 0 ? 1 : 0)}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-slate-200 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-base font-semibold">Expertise</Label>
                {filters.expertise.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={() => setFilters({ ...filters, expertise: [] })}>
                    Clear
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {expertiseOptions.map((expertise) => (
                  <label
                    key={expertise}
                    className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-slate-50"
                  >
                    <Checkbox
                      checked={filters.expertise.includes(expertise)}
                      onCheckedChange={() => toggleExpertise(expertise)}
                    />
                    <span className="text-sm">{expertise}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-base font-semibold mb-3 block">Max Hourly Rate: ₹{filters.maxRate}</Label>
              <Slider
                value={[filters.maxRate]}
                onValueChange={(value) => setFilters({ ...filters, maxRate: value[0] })}
                max={12000}
                min={4000}
                step={400}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>₹4,000</span>
                <span>₹12,000</span>
              </div>
            </div>

            <div>
              <Label className="text-base font-semibold mb-3 block">
                Minimum Rating: {filters.minRating > 0 ? filters.minRating.toFixed(1) : "Any"}
              </Label>
              <Slider
                value={[filters.minRating]}
                onValueChange={(value) => setFilters({ ...filters, minRating: value[0] })}
                max={5}
                min={0}
                step={0.5}
                className="w-full"
              />
            </div>

            <div>
              <Label className="text-base font-semibold mb-3 block">Availability</Label>
              <Select
                value={filters.availability}
                onValueChange={(value) => setFilters({ ...filters, availability: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Lawyers</SelectItem>
                  <SelectItem value="available">Available Now</SelectItem>
                  <SelectItem value="busy">Busy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
              <X className="w-4 h-4 mr-2" />
              Clear All Filters
            </Button>
          </div>
        )}
      </Card>

      {/* Results */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-slate-600">
          Showing <span className="font-semibold text-slate-900">{filteredLawyers.length}</span> lawyers
        </p>
      </div>

      {filteredLawyers.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No lawyers found</h3>
          <p className="text-slate-600 mb-4">Try adjusting your filters or search query</p>
          <Button onClick={clearFilters}>Clear Filters</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredLawyers.map((lawyer) => (
            <Card key={lawyer.id} className="p-6 hover:shadow-xl transition-all border-slate-200">
              <div className="flex gap-4 mb-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={lawyer.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{lawyer.name.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 truncate">{lawyer.name}</h3>
                      <p className="text-sm text-slate-600">{lawyer.title}</p>
                    </div>
                    <Badge variant={lawyer.availability === "Available" ? "default" : "secondary"} className="ml-2">
                      {lawyer.availability}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-3 text-sm mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{lawyer.rating}</span>
                      <span className="text-slate-600">({lawyer.reviewCount})</span>
                    </div>
                    <div className="text-slate-600">•</div>
                    <div className="text-slate-600">{lawyer.experience} exp</div>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-4 line-clamp-2">{lawyer.bio}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {lawyer.expertise.slice(0, 3).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {lawyer.expertise.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{lawyer.expertise.length - 3} more
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-y border-slate-200">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-xs text-slate-600">{lawyer.responseTime}</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="text-xs text-slate-600">{lawyer.successRate}% success</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <TrendingUp className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="text-xs text-slate-600">{lawyer.casesHandled} cases</div>
                </div>
              </div>

              {lawyer.friendsWorkedWith.length > 0 && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-semibold text-slate-900">
                      Your connections worked with this lawyer
                    </span>
                  </div>
                  {lawyer.friendsWorkedWith.map((friend, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={friend.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>
                        {friend.name} - {friend.case}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-slate-900">₹{lawyer.hourlyRate}</span>
                  <span className="text-slate-600">/hour</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedLawyer(lawyer)}>
                    View Profile
                  </Button>
                  <Button size="sm">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Lawyer Profile Modal */}
      {selectedLawyer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Lawyer Profile</h2>
              <Button variant="ghost" size="icon" onClick={() => setSelectedLawyer(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-start gap-6">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={selectedLawyer.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{selectedLawyer.name.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{selectedLawyer.name}</h3>
                      <p className="text-slate-600">{selectedLawyer.title}</p>
                    </div>
                    <Badge variant={selectedLawyer.availability === "Available" ? "default" : "secondary"}>
                      {selectedLawyer.availability}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 text-sm mt-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-lg">{selectedLawyer.rating}</span>
                      <span className="text-slate-600">({selectedLawyer.reviewCount} reviews)</span>
                    </div>
                    <div className="text-slate-600">•</div>
                    <div className="text-slate-600">{selectedLawyer.experience} experience</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">{selectedLawyer.successRate}%</div>
                  <div className="text-xs text-slate-600">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">{selectedLawyer.casesHandled}</div>
                  <div className="text-xs text-slate-600">Cases Handled</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">₹{selectedLawyer.hourlyRate}</div>
                  <div className="text-xs text-slate-600">Per Hour</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-slate-900">{selectedLawyer.responseTime}</div>
                  <div className="text-xs text-slate-600">Response Time</div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-2">About</h4>
                <p className="text-slate-600 leading-relaxed">{selectedLawyer.bio}</p>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Areas of Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedLawyer.expertise.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {selectedLawyer.friendsWorkedWith.length > 0 && (
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3">Your Connections</h4>
                  <div className="space-y-3">
                    {selectedLawyer.friendsWorkedWith.map((friend, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={friend.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-slate-900">{friend.name}</div>
                          <div className="text-sm text-slate-600">Worked together on: {friend.case}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button className="flex-1" size="lg">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Contact Lawyer
                </Button>
                <Button variant="outline" size="lg">
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default function FindLawyersPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />
      <div className="flex">
        <DashboardNav />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            }
          >
            <FindLawyersContent />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
