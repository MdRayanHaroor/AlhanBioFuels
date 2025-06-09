import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { TrendingUp, Globe, Users, Award, Target, BarChart3, PieChart, Building, Handshake } from "lucide-react"

export default function InvestorsPage() {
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
      value: "₹2.5 Cr",
      description: "International sales contribution",
      icon: Globe,
      color: "text-blue-600",
    },
    {
      title: "Customer Base",
      value: "500+",
      description: "Active customers worldwide",
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "Production Capacity",
      value: "10,000 MT",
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
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600"
                >
                  Download Investor Deck
                </Button>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/placeholder.svg?height=400&width=600"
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

      {/* Investment Opportunities */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Investment Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {investmentOpportunities.map((opportunity, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-green-800">{opportunity.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">{opportunity.description}</p>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="font-semibold">Investment Required:</span>
                      <span className="text-green-600 font-bold">{opportunity.investment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Expected Returns:</span>
                      <span className="text-blue-600 font-bold">{opportunity.returns}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Timeline:</span>
                      <span className="text-purple-600 font-bold">{opportunity.timeline}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-6 bg-green-600 hover:bg-green-700">Learn More</Button>
                </CardContent>
              </Card>
            ))}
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
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Mohammed Irfan</h3>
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
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Ejaz Ahmed</h3>
                <p className="text-lg text-blue-600 font-semibold mb-2">Head of Marketing</p>
                <p className="text-green-600 font-medium mb-4">+91 97890 38656</p>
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
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Download Investor Deck
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
