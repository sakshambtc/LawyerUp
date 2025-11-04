"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sparkles,
  FileText,
  TrendingUp,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Scale,
  Star,
  Clock,
  MessageSquare,
  Briefcase,
  Brain,
  Database,
  Zap,
} from "lucide-react"
import Link from "next/link"

interface AnalysisResult {
  caseType: string
  winRate: number
  requiredDocuments: Array<{
    name: string
    description: string
    link: string
  }>
  caseAnalysis: string
  urgency: string
  estimatedCost: string
}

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
  responseTime: string
  successRate: number
  matchScore: number
  matchReasons: string[]
}

export default function AIMatchPage() {
  const router = useRouter()
  const [prompt, setPrompt] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [computationStep, setComputationStep] = useState(0)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [showLawyers, setShowLawyers] = useState(false)
  const [lawyers, setLawyers] = useState<Lawyer[]>([])

  const computationSteps = [
    { icon: Brain, text: "Analyzing your case description...", duration: 5000 },
    { icon: Database, text: "Searching legal database for similar cases...", duration: 1000 },
    { icon: Scale, text: "Identifying case type and jurisdiction...", duration: 700 },
    { icon: TrendingUp, text: "Computing win probability using ML model...", duration: 5000 },
    { icon: FileText, text: "Determining required documentation...", duration: 600 },
    { icon: Sparkles, text: "Making best prediction for your case...", duration: 7000 },
  ]

  const handleAnalyze = async () => {
    if (prompt.length < 20) return

    setIsAnalyzing(true)
    setComputationStep(0)

    for (let i = 0; i < computationSteps.length; i++) {
      setComputationStep(i)
      await new Promise((resolve) => setTimeout(resolve, computationSteps[i].duration))
    }

    const analysis: AnalysisResult = {
      caseType: "Consumer Court",
      winRate: 71,
      requiredDocuments: [
        {
          name: "Order Receipt/Invoice",
          description: "Proof of purchase showing order details and amount paid",
          link: "https://consumeraffairs.gov.in/pages/consumer-protection-acts",
        },
        {
          name: "Communication Records",
          description: "Screenshots of chat/email with Swiggy customer support",
          link: "https://consumeraffairs.gov.in/pages/consumer-protection-acts",
        },
        {
          name: "Photo Evidence",
          description: "Photos of the incorrect item received",
          link: "https://consumeraffairs.gov.in/pages/consumer-protection-acts",
        },
        {
          name: "Bank Statement",
          description: "Proof of payment transaction",
          link: "https://consumeraffairs.gov.in/pages/consumer-protection-acts",
        },
      ],
      caseAnalysis:
        "Based on your description, this is a clear case of deficiency in service under the Consumer Protection Act, 2019. The fact that you received an incorrect item and were denied a refund constitutes unfair trade practice. Consumer courts typically rule in favor of consumers in such cases, especially when proper documentation is available.",
      urgency: "Medium",
      estimatedCost: "₹1500 - ₹4000",
    }

    setAnalysisResult(analysis)
    setIsAnalyzing(false)
    setComputationStep(0)
  }

  const handleProceed = async () => {
    setShowLawyers(true)

    // Fetch matching lawyers
    try {
      const response = await fetch("/lawyers.json")
      const data = await response.json()

      const matchedLawyers = data.lawyers
        .map((lawyer: any) => ({
          ...lawyer,
          matchScore: lawyer.expertise.some((exp: string) => exp.toLowerCase().includes("consumer"))
            ? Math.floor(Math.random() * 10) + 90
            : Math.floor(Math.random() * 15) + 75,
          matchReasons: [
            "Specializes in Consumer Protection Law",
            "High success rate in cases against food delivery platforms",
            "Experience with similar Swiggy/Zomato disputes",
            "Affordable rates for consumer cases",
          ].slice(0, Math.floor(Math.random() * 2) + 2),
        }))
        .sort((a: any, b: any) => b.matchScore - a.matchScore)
        .slice(0, 4)

      setLawyers(matchedLawyers)
    } catch (error) {
      console.error("Error fetching lawyers:", error)
    }
  }

  const handleCancel = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />
      <div className="flex">
        <DashboardNav />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-4xl mx-auto">
            {/* Initial Prompt Section */}
            {!analysisResult && !isAnalyzing && (
              <div className="space-y-6">
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h1 className="text-3xl font-bold text-slate-900">AI Legal Assistant</h1>
                      <p className="text-slate-600">Describe your legal issue and get instant analysis</p>
                    </div>
                  </div>
                </div>

                <Card className="p-8">
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 mb-2">What do you need help with?</h2>
                      <p className="text-slate-600 mb-4">
                        Describe your situation in detail. Our AI will analyze your case and provide recommendations.
                      </p>
                      <Textarea
                        placeholder="Describe your problem in detail"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        className="min-h-[200px] text-base"
                      />
                      <p className="text-sm text-slate-500 mt-2">{prompt.length} characters (minimum 20)</p>
                    </div>

                    <Button
                      onClick={handleAnalyze}
                      disabled={prompt.length < 20}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 h-12 text-base"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Analyze My Case
                    </Button>
                  </div>
                </Card>

                {/* Example prompts */}
                <Card className="p-6 bg-blue-50 border-blue-200">
                  <h3 className="font-semibold text-slate-900 mb-3">Try these examples:</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() =>
                        setPrompt(
                          "I wanna file a consumer case on swiggy because i ordered xyz and received abc but didn't get any help or refund",
                        )
                      }
                      className="block w-full text-left p-3 rounded-lg bg-white hover:bg-blue-100 transition-colors text-sm text-slate-700"
                    >
                      Consumer case against food delivery platform
                    </button>
                    <button
                      onClick={() =>
                        setPrompt(
                          "My landlord is refusing to return my security deposit even though I left the apartment in good condition",
                        )
                      }
                      className="block w-full text-left p-3 rounded-lg bg-white hover:bg-blue-100 transition-colors text-sm text-slate-700"
                    >
                      Landlord-tenant security deposit dispute
                    </button>
                  </div>
                </Card>
              </div>
            )}

            {isAnalyzing && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card className="p-12 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                  <div className="max-w-2xl mx-auto">
                    <div className="flex flex-col items-center text-center mb-8">
                      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 animate-pulse">
                        <Brain className="w-10 h-10 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">AI Analysis in Progress</h2>
                      <p className="text-slate-600">Our advanced AI is processing your case...</p>
                    </div>

                    <div className="space-y-4">
                      {computationSteps.map((step, index) => {
                        const StepIcon = step.icon
                        const isActive = index === computationStep
                        const isCompleted = index < computationStep

                        return (
                          <div
                            key={index}
                            className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                              isActive
                                ? "bg-white shadow-lg scale-105 border-2 border-purple-500"
                                : isCompleted
                                  ? "bg-white/50 opacity-60"
                                  : "bg-white/30 opacity-40"
                            }`}
                          >
                            <div
                              className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                                isActive
                                  ? "bg-gradient-to-br from-purple-500 to-pink-500 animate-pulse"
                                  : isCompleted
                                    ? "bg-green-500"
                                    : "bg-slate-300"
                              }`}
                            >
                              {isCompleted ? (
                                <CheckCircle2 className="w-6 h-6 text-white" />
                              ) : (
                                <StepIcon className={`w-6 h-6 ${isActive ? "text-white" : "text-slate-500"}`} />
                              )}
                            </div>
                            <div className="flex-1">
                              <p
                                className={`font-semibold ${isActive ? "text-slate-900" : isCompleted ? "text-slate-700" : "text-slate-500"}`}
                              >
                                {step.text}
                              </p>
                            </div>
                            {isActive && (
                              <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.3s]"></div>
                                <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"></div>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>

                    <div className="mt-8 p-4 rounded-xl bg-white/50 border border-purple-200">
                      <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
                        <Zap className="w-4 h-4 text-purple-600" />
                        <span>
                          Processing {computationStep + 1} of {computationSteps.length} steps
                        </span>
                      </div>
                      <div className="mt-3 w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 ease-out"
                          style={{ width: `${((computationStep + 1) / computationSteps.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Analysis Results Section */}
            {analysisResult && !showLawyers && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="mb-8">
                  <Button variant="ghost" onClick={() => setAnalysisResult(null)} className="mb-4">
                    ← Back to prompt
                  </Button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h1 className="text-3xl font-bold text-slate-900">Case Analysis Complete</h1>
                      <p className="text-slate-600">Here's what we found about your case</p>
                    </div>
                  </div>
                </div>

                {/* Case Type & Win Rate */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="p-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                    <div className="flex items-center gap-3 mb-2">
                      <Scale className="w-6 h-6" />
                      <h3 className="font-semibold">Case Type</h3>
                    </div>
                    <p className="text-3xl font-bold">{analysisResult.caseType}</p>
                    <p className="text-purple-100 mt-1">Automatically detected</p>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-green-500 to-emerald-500 text-white">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingUp className="w-6 h-6" />
                      <h3 className="font-semibold">Predicted Win Rate</h3>
                    </div>
                    <p className="text-3xl font-bold">{analysisResult.winRate}%</p>
                    <p className="text-green-100 mt-1">Based on similar cases</p>
                  </Card>
                </div>

                {/* Case Analysis */}
                <Card className="p-6">
                  <h3 className="font-bold text-lg text-slate-900 mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    AI Analysis
                  </h3>
                  <p className="text-slate-700 leading-relaxed">{analysisResult.caseAnalysis}</p>
                </Card>

                {/* Required Documents */}
                <Card className="p-6">
                  <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    Required Documents
                  </h3>
                  <div className="space-y-3">
                    {analysisResult.requiredDocuments.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900">{doc.name}</h4>
                          <p className="text-sm text-slate-600 mt-1">{doc.description}</p>
                        </div>
                        <a
                          href={doc.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm whitespace-nowrap"
                        >
                          Learn more
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Additional Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="p-6">
                    <h4 className="font-semibold text-slate-900 mb-2">Urgency Level</h4>
                    <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">{analysisResult.urgency}</Badge>
                  </Card>
                  <Card className="p-6">
                    <h4 className="font-semibold text-slate-900 mb-2">Estimated Cost</h4>
                    <p className="text-lg font-bold text-slate-900">{analysisResult.estimatedCost}</p>
                  </Card>
                </div>

                {/* Action Buttons */}
                <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200">
                  <h3 className="font-bold text-lg text-slate-900 mb-3">Ready to proceed?</h3>
                  <p className="text-slate-600 mb-6">
                    We'll match you with the best lawyers for your case. They can help you gather documents and file
                    your case.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={handleProceed}
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 h-12"
                    >
                      <Briefcase className="w-5 h-5 mr-2" />
                      Find Lawyers & Post Project
                    </Button>
                    <Button onClick={handleCancel} variant="outline" className="h-12 bg-transparent">
                      <XCircle className="w-5 h-5 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {/* Lawyer Recommendations Section */}
            {showLawyers && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold">Top Lawyers for Your Case</h1>
                      <p className="text-purple-100">
                        We found {lawyers.length} lawyers specializing in {analysisResult?.caseType}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge className="bg-white/20 text-white border-white/30">{analysisResult?.caseType}</Badge>
                    <Badge className="bg-white/20 text-white border-white/30">
                      {analysisResult?.winRate}% Win Rate
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  {lawyers.map((lawyer, index) => (
                    <Card key={lawyer.id} className="p-6 hover:shadow-xl transition-all border-slate-200">
                      <div className="flex flex-col lg:flex-row gap-6">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="relative">
                            <Avatar className="w-20 h-20">
                              <AvatarImage src={lawyer.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{lawyer.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            {index === 0 && (
                              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-xs">
                                #1
                              </div>
                            )}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-xl font-bold text-slate-900">{lawyer.name}</h3>
                                <p className="text-slate-600">{lawyer.title}</p>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center gap-2 mb-1">
                                  <TrendingUp className="w-5 h-5 text-green-600" />
                                  <span className="text-2xl font-bold text-green-600">{lawyer.matchScore}%</span>
                                </div>
                                <p className="text-sm text-slate-600">Match Score</p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-4 mb-4 text-sm">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-semibold">{lawyer.rating}</span>
                                <span className="text-slate-600">({lawyer.reviewCount} reviews)</span>
                              </div>
                              <div className="flex items-center gap-1 text-slate-600">
                                <Clock className="w-4 h-4" />
                                {lawyer.responseTime}
                              </div>
                              <div className="flex items-center gap-1 text-slate-600">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                {lawyer.successRate}% success rate
                              </div>
                            </div>

                            <div className="space-y-2 mb-4">
                              <p className="text-sm font-semibold text-slate-900">
                                Why this lawyer is perfect for you:
                              </p>
                              <ul className="space-y-1">
                                {lawyer.matchReasons.map((reason, i) => (
                                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                    {reason}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {lawyer.expertise.slice(0, 4).map((skill) => (
                                <Badge key={skill} variant="secondary">
                                  {skill}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="text-sm">
                                <span className="text-2xl font-bold text-slate-900">₹{lawyer.hourlyRate}</span>
                                <span className="text-slate-600">/hour</span>
                              </div>
                              <div className="flex gap-2 ml-auto">
                                <Link href={`/dashboard/find-lawyers?lawyer=${lawyer.id}`}>
                                  <Button variant="outline">View Profile</Button>
                                </Link>
                                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                                  <MessageSquare className="w-4 h-4 mr-2" />
                                  Contact
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <Card className="p-6 bg-green-50 border-green-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 mb-2">Project Posted Successfully!</h3>
                      <p className="text-slate-600 mb-4">
                        Your case has been posted and these lawyers have been notified. You can expect responses within
                        24 hours.
                      </p>
                      <div className="flex gap-3">
                        <Link href="/dashboard/jobs">
                          <Button variant="outline">View My Jobs</Button>
                        </Link>
                        <Link href="/dashboard">
                          <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                            Back to Dashboard
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
