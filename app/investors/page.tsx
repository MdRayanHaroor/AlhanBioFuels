"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import {
  TrendingUp,
  Globe,
  Users,
  Award,
  Target,
  BarChart3,
  PieChart,
  Building,
  Handshake,
  Lock,
  FileText,
  UserPlus,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { sendInvestorRegistration } from "@/lib/actions"

export default function InvestorsPage() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleDownloadInvestorForm = () => {
    const link = document.createElement("a")
    link.href = "/investor-application.pdf"
    link.download = "Investor-Interest-Form.pdf"
    link.target = "_blank"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const financialHighlights = [
    {
      title: "Annual Revenue Growth",
      value: "35%",
      description: "Year-over-year growth in 2024",
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "Export Revenue",
      value: "₹7 Cr",
      description: "International sales contribution",
      icon: Globe,
      color: "text-blue-600",
    },
    {
      title: "Customer Base",
      value: "45",
      description: "Active customers worldwide",
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "Production Capacity",
      value: "14,000 MT",
      description: "Annual manufacturing capacity",
      icon: Building,
      color: "text-orange-600",
    },
  ]

  const investmentOpportunities = [
    {
      title: "Capacity Expansion",
      description: "Expand manufacturing capacity to meet growing demand",
      investment: "₹5 Crores",
      returns: "25-30% IRR",
      timeline: "18-24 months",
    },
    {
      title: "Export Market Development",
      description: "Establish presence in new international markets",
      investment: "₹2 Crores",
      returns: "30-35% IRR",
      timeline: "12-18 months",
    },
    {
      title: "Technology Upgrade",
      description: "Modernize production lines with latest technology",
      investment: "₹3 Crores",
      returns: "20-25% IRR",
      timeline: "12-15 months",
    },
  ]

  const marketOpportunities = [
    {
      market: "Global Biomass Market",
      size: "$68.4 Billion",
      growth: "6.1% CAGR",
      opportunity: "Growing demand for renewable energy",
    },
    {
      market: "Charcoal Briquettes Market",
      size: "$2.8 Billion",
      growth: "4.8% CAGR",
      opportunity: "Increasing BBQ and grilling popularity",
    },
    {
      market: "Cocopeat Market",
      size: "$1.2 Billion",
      growth: "8.2% CAGR",
      opportunity: "Sustainable agriculture growth",
    },
  ]

  const privateAccessFeatures = [
    "Reports, project updates & documents",
    "Investment opportunities",
    "JV / Partnership offers",
    "Angel / HNI / VC collaborations",
    "International investor engagements",
  ]

  const handleInvestorRegistration = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const result = await sendInvestorRegistration(formData)

      if (result.success) {
        toast({
          title: "Registration Successful!",
          description: "Thank you for your interest. We'll get back to you shortly.",
        })
        setIsRegistrationOpen(false)
        form.reset()
      } else {
        toast({
          title: "Registration Failed",
          description: result.error || "Please try again later.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit registration. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Investor Relations</h1>
              <p className="text-xl mb-8">
                Join us in powering the future with sustainable energy solutions. Discover investment opportunities in
                the rapidly growing renewable energy sector with Alhan Bio Fuels.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                    Investment Inquiry
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-green-600 hover:bg-gray-100"
                  onClick={handleDownloadInvestorForm}
                >
                  Download Investor Interest Form
                </Button>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/investor-1.jpeg?height=400&width=600"
                alt="Investment Opportunities"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Financial Highlights */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Financial Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {financialHighlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Icon className={`h-12 w-12 mx-auto mb-4 ${highlight.color}`} />
                    <h3 className="text-3xl font-bold mb-2">{highlight.value}</h3>
                    <h4 className="text-lg font-semibold mb-2">{highlight.title}</h4>
                    <p className="text-gray-600 text-sm">{highlight.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Private Access Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl flex items-center justify-center gap-3 text-blue-800">
                  <Lock className="h-8 w-8" />
                  Private Access for Investors
                </CardTitle>
                <p className="text-gray-600 mt-2">
                  Exclusive access to confidential information and opportunities for registered investors
                </p>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {privateAccessFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <FileText className="h-4 w-4 text-white" />
                      </div>
                      <span className="font-medium text-gray-800">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <Dialog open={isRegistrationOpen} onOpenChange={setIsRegistrationOpen}>
                    <DialogTrigger asChild>
                      <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-3">
                        <UserPlus className="h-5 w-5 mr-2" />
                        Register as Investor
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl text-center">Investor Registration Form</DialogTitle>
                        <p className="text-center text-gray-600">
                          Please fill in the following details to register your interest
                        </p>
                      </DialogHeader>

                      <form
                        id="investor-registration-form"
                        onSubmit={handleInvestorRegistration}
                        className="space-y-6 mt-6"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="investorName">Name of Investor *</Label>
                            <Input id="investorName" name="investorName" required className="mt-1" />
                          </div>
                          <div>
                            <Label htmlFor="gender">Gender *</Label>
                            <Select name="gender" required>
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                                <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="aadhaarNumber">Aadhaar Number *</Label>
                            <Input
                              id="aadhaarNumber"
                              name="aadhaarNumber"
                              required
                              className="mt-1"
                              placeholder="XXXX XXXX XXXX"
                              pattern="\d{12}"
                              maxLength={12}
                              inputMode="numeric"
                            />
                          </div>
                          <div>
                            <Label htmlFor="panNumber">PAN Number *</Label>
                            <Input
                              id="panNumber"
                              name="panNumber"
                              required
                              className="mt-1"
                              placeholder="ABCDE1234F"
                              pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                              maxLength={10}
                              style={{ textTransform: "uppercase" }}
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="investmentInterest">Interest & Level of Investment *</Label>
                          <Select name="investmentInterest" required>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select investment level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="angel-under-50l">Angel Investor (Under ₹50 Lakhs)</SelectItem>
                              <SelectItem value="hni-50l-5cr">HNI (₹50 Lakhs - ₹5 Crores)</SelectItem>
                              <SelectItem value="vc-above-5cr">VC/PE (Above ₹5 Crores)</SelectItem>
                              <SelectItem value="strategic-partner">Strategic Partnership</SelectItem>
                              <SelectItem value="joint-venture">Joint Venture</SelectItem>
                              <SelectItem value="international">International Investor</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="address">Address *</Label>
                          <Textarea
                            id="address"
                            name="address"
                            required
                            className="mt-1"
                            rows={3}
                            placeholder="Complete address with city, state, and pincode"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="contactNumber">Contact Number *</Label>
                            <Input
                              id="contactNumber"
                              name="contactNumber"
                              type="tel"
                              required
                              className="mt-1"
                              placeholder="+91 9876543210"
                              pattern="^(\+?\d{1,3}[\s-]?)?\d{10}$"
                            />
                          </div>
                          <div>
                            <Label htmlFor="emailId">Email ID *</Label>
                            <Input id="emailId" name="emailId" type="email" required className="mt-1" />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="additionalInfo">Additional Information</Label>
                          <Textarea
                            id="additionalInfo"
                            name="additionalInfo"
                            className="mt-1"
                            rows={4}
                            placeholder="Please share any additional information about your investment interests, experience, or specific requirements..."
                          />
                        </div>

                        <div className="flex gap-4 pt-4">
                          <Button
                            type="button"
                            variant="outline"
                            className="flex-1"
                            onClick={() => setIsRegistrationOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            className="flex-1 bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <>
                                <svg
                                  className="animate-spin h-5 w-5 text-white"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                  <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a10 10 0 00-9 9h4z"
                                  />
                                </svg>
                                Registering...
                              </>
                            ) : (
                              "Register Interest"
                            )}
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Market Opportunities */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Market Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {marketOpportunities.map((market, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-800">{market.market}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">{market.size}</div>
                      <div className="text-lg font-semibold text-gray-700">Market Size</div>
                    </div>
                    <div className="text-center">
                      <Badge className="bg-blue-600 text-white text-lg px-4 py-2">{market.growth}</Badge>
                      <div className="text-sm text-gray-600 mt-2">Expected Growth Rate</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-2">Key Opportunity:</h4>
                      <p className="text-green-700 text-sm">{market.opportunity}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Mr. Mohammed Irfan</h3>
                <p className="text-lg text-green-600 font-semibold mb-4">Chief Executive Officer</p>
                <p className="text-gray-600">
                  Visionary leader with extensive experience in renewable energy sector, driving strategic growth and
                  operational excellence.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Mr. Ejaz Ahmed</h3>
                <p className="text-lg text-blue-600 font-semibold mb-2">Chief Marketing Officer</p>
                <p className="text-gray-600">
                  Strategic marketing expert leading brand development, customer acquisition, and market expansion
                  initiatives.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Invest */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Invest in Alhan Bio Fuels?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Growing Market</h3>
                <p className="text-gray-600">
                  Renewable energy market is experiencing unprecedented growth with strong government support and
                  increasing environmental awareness.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Award className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Proven Track Record</h3>
                <p className="text-gray-600">
                  10+ years of consistent growth, quality products, and satisfied customers across domestic and
                  international markets.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Globe className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Export Potential</h3>
                <p className="text-gray-600">
                  Strong export capabilities with established presence in international markets and growing global
                  demand.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <BarChart3 className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Scalable Business</h3>
                <p className="text-gray-600">
                  Proven business model with clear scalability opportunities and multiple revenue streams across product
                  categories.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Handshake className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Strategic Partnerships</h3>
                <p className="text-gray-600">
                  Strong relationships with suppliers, distributors, and customers creating sustainable competitive
                  advantages.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <PieChart className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Diversified Portfolio</h3>
                <p className="text-gray-600">
                  Multiple product lines reducing risk and providing stability across different market segments and
                  applications.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-green-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Invest in the Future?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join us in building a sustainable future while generating attractive returns. Contact our investor relations
            team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                Schedule Meeting
              </Button>
            </Link>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-green-600 hover:bg-gray-100"
              onClick={handleDownloadInvestorForm}
            >
              Download Investor Interest Form
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
