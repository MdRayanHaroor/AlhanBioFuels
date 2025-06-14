import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Leaf, Shield, Award, Users, Globe, CheckCircle, Target, Eye, Heart } from "lucide-react"

export default function AboutPage() {
  const milestones = [
    {
      year: "2014",
      title: "Company Founded",
      description: "Started with a vision to provide sustainable energy solutions",
    },
    {
      year: "2016",
      title: "First Production Unit",
      description: "Established our first biomass briquette manufacturing facility",
    },
    {
      year: "2018",
      title: "Product Diversification",
      description: "Expanded into charcoal briquettes and cocopeat products",
    },
    { year: "2020", title: "Quality Certifications", description: "Achieved ISO certifications and quality standards" },
    { year: "2022", title: "Export Markets", description: "Started exporting to international markets" },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Became a leading supplier with 45+ satisfied customers across 3 countries",
    },
  ]

  const values = [
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Committed to environmental protection through renewable energy solutions",
    },
    {
      icon: Shield,
      title: "Quality",
      description: "Maintaining highest quality standards in all our products and services",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Dedicated to exceeding customer expectations with personalized service",
    },
    {
      icon: Award,
      title: "Innovation",
      description: "Continuously improving our processes and developing new solutions",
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
              <h1 className="text-4xl md:text-6xl font-bold mb-6">About Alhan Bio Fuels</h1>
              <p className="text-xl mb-8">
                Pioneering sustainable energy solutions since 2014, we are committed to providing premium biomass
                briquettes, charcoal products, and eco-friendly fuel alternatives that power a cleaner future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                    Get In Touch
                  </Button>
                </Link>
                <Link href="/products">
                  <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                    View Products
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Alhan Bio Fuels Factory"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center">
              <CardHeader>
                <Target className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-2xl text-green-800">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  To provide sustainable, high-quality biomass and charcoal products that contribute to a cleaner
                  environment while meeting diverse energy needs of our customers worldwide. We are actively exporting
                  our eco-friendly fuel products and growing our global presence by supplying to international markets
                  with reliable logistics support.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Eye className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-2xl text-blue-800">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  To become the leading global supplier of renewable energy solutions, driving the transition towards
                  sustainable energy consumption across industries and communities while expanding our export footprint
                  in UK markets.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle className="text-2xl text-purple-800">Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Sustainability, Quality, Innovation, and Customer Focus drive everything we do. We believe in creating
                  value for all stakeholders while protecting our environment and building lasting international
                  partnerships.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Core Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Icon className="h-10 w-10 text-green-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Global Presence Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Global Presence & Exports</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-green-800">Expanding Worldwide</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                We are actively exporting our eco-friendly fuel products and growing our global presence by supplying to
                international markets with reliable logistics support. Our export portfolio includes cocopeat, charcoal
                briquettes, wood coal, and other premium products to Europe regions.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Globe className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-green-800">3 Countries</h4>
                  <p className="text-sm text-gray-600">Export markets</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Award className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-blue-800">Export Licensed</h4>
                  <p className="text-sm text-gray-600">Government approved</p>
                </div>
              </div>
              <div className="mt-6">
                <Link href="/exports">
                  <Button className="bg-green-600 hover:bg-green-700">Learn More About Exports</Button>
                </Link>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image src="/placeholder.svg?height=400&width=600" alt="Global Exports" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Company Story & Timeline */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-green-200"></div>

              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-8 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <Badge className="mb-2 bg-green-600">{milestone.year}</Badge>
                        <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-600 rounded-full border-4 border-white"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">45</div>
              <div className="text-lg">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">18</div>
              <div className="text-lg">Product Lines</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-lg">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">3</div>
              <div className="text-lg">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">MI</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Mohammed Irfan. M</h3>
                <p className="text-green-600 font-medium mb-2">Chief Executive Officer</p>
                <p className="text-gray-600 text-sm">Leading the company's strategic vision and overall operations</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">EA</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Ejaz Ahmed. D</h3>
                <p className="text-blue-600 font-medium mb-2">Chief Marketing Officer</p>
                <p className="text-gray-600 text-sm">Driving global marketing strategies and business development</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">HR</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Hafiz Mohammed Rizwan</h3>
                <p className="text-purple-600 font-medium mb-2">Chief Administrative Officer</p>
                <p className="text-gray-600 text-sm">
                  Managing administrative operations and organizational efficiency
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">AK</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Aqeel Adnan. K</h3>
                <p className="text-orange-600 font-medium mb-2">Plant Incharge</p>
                <p className="text-gray-600 text-sm">Overseeing production operations and quality control</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Facilities & Capabilities */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Facilities</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-green-800">State-of-the-Art Manufacturing</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold">Advanced Production Lines</h4>
                    <p className="text-gray-600">Modern machinery for biomass briquette and charcoal production</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold">Quality Control Laboratory</h4>
                    <p className="text-gray-600">In-house testing facilities ensuring consistent product quality</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold">Export Packaging Facility</h4>
                    <p className="text-gray-600">Specialized packaging for international shipping requirements</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold">Warehouse & Logistics</h4>
                    <p className="text-gray-600">Large storage capacity with efficient global distribution network</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Manufacturing Facility"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-800">Certifications & Standards</h2>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-8">
            <Card className="p-6">
              <CheckCircle className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold">BIS Certified</h3>
              <p className="text-sm text-gray-600">Bureau of Indian Standards</p>
            </Card>
            <Card className="p-6">
              <Globe className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold">Export License</h3>
              <p className="text-sm text-gray-600">International Trade</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-green-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Partner With Us?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied customers worldwide who trust Alhan Bio Fuels for their sustainable energy needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                Contact Us Today
              </Button>
            </Link>
            <Link href="/exports">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                Explore Exports
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
