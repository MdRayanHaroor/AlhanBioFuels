import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Ship, Truck, Award, CheckCircle, Package } from "lucide-react"

export default function ExportsPage() {
  const exportProducts = [
    {
      category: "Cocopeat Products",
      products: ["Premium Quality 5kg Block", "High EC 5kg Block", "Low EC 5kg Block"],
      description: "Premium growing medium for international horticulture and agriculture markets",
      image: "/images/exports/cocopeat/cocopeat-export-main.jpeg",
    },
    {
      category: "Charcoal Briquettes",
      products: ["Coconut Shell Charcoal Hexagonal", "Sheesha Coal", "Magic Coal", "Wood Coal"],
      description: "High-quality charcoal products for BBQ, grilling, and hookah markets worldwide",
      image: "/images/exports/charcoal/charcoal-export-main.jpeg",
    },
    {
      category: "Coal Products",
      products: ["Indonesian Coal Bulk", "Indonesian Coal Crushed", "Mine Coal", "Pet Coke", "Met Coke"],
      description: "Industrial-grade coal products for power generation and manufacturing",
      image: "/images/exports/coal/coal-export-main.jpeg",
    },
    {
      category: "Others",
      products: ["Activated Carbon", "Starter Cube"],
      description: "Specialized products for filtration and fire-starting applications",
      image: "/images/exports/others/others-export-main.jpeg",
    },
  ]

  const exportMarkets = [
    {
      region: "Middle East",
      countries: ["United Arab Emirates", "Qatar", "Egypt", "Iran"],
      icon: "🌍",
      description: "Strong demand for premium charcoal products and sustainable fuel solutions",
      highlights: ["High-quality BBQ charcoal", "Industrial coal products", "Eco-friendly alternatives"],
    },
    {
      region: "Europe",
      countries: ["United Kingdom"],
      icon: "🌍",
      description: "Growing market presence with eco-friendly product demand",
      highlights: ["Sustainable biomass", "Premium cocopeat", "Carbon-neutral solutions"],
    },
  ]

  const logisticsServices = [
    {
      title: "Sea Freight",
      description: "Cost-effective shipping for bulk orders worldwide",
      icon: Ship,
      features: ["Container shipping", "Bulk cargo handling", "Port-to-port delivery", "Competitive rates"],
    },
    {
      title: "Land Transportation",
      description: "Efficient overland delivery across borders",
      icon: Truck,
      features: ["Cross-border trucking", "Regional distribution", "Door-to-door service", "Real-time tracking"],
    },
    {
      title: "Documentation Support",
      description: "Complete export documentation assistance",
      icon: Package,
      features: ["Export licenses", "Customs clearance", "Quality certificates", "Shipping documents"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Global Exports</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Expanding our reach worldwide with premium eco-friendly fuel products and sustainable solutions. We export
            to European markets with reliable logistics support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                Export Inquiry
              </Button>
            </Link>
            <Link href="/products">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                View Export Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Export Products */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Export Product Portfolio</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            We export premium eco-friendly solutions to international markets, ensuring global availability of our
            sustainable fuel alternatives.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {exportProducts.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.category}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-2 right-2 bg-green-600">Export Ready</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl mb-3 text-green-800">{category.category}</CardTitle>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Available Products:</h4>
                    {category.products.map((product, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-gray-700">{product}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Export Markets */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Export Markets</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            We proudly serve customers across multiple continents, delivering premium eco-friendly products to meet
            diverse market demands with reliable logistics and quality assurance.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {exportMarkets.map((market, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-600">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <CardTitle className="text-2xl font-bold text-green-800">{market.region}</CardTitle>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 font-semibold">
                      {market.countries.length} {market.countries.length === 1 ? "Country" : "Countries"}
                    </Badge>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{market.description}</p>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      Key Markets
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {market.countries.map((country, idx) => (
                        <div
                          key={idx}
                          className="bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-green-50 transition-colors"
                        >
                          {country}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      Popular Products
                    </h4>
                    <div className="space-y-2">
                      {market.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-sm text-gray-700">
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Market Stats */}
          <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold text-center mb-8">Export Performance</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">5</div>
                <div className="text-sm opacity-90">Countries Served</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2</div>
                <div className="text-sm opacity-90">Continents</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-sm opacity-90">Export Orders</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-sm opacity-90">Quality Assured</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logistics Services */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Logistics & Shipping</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Comprehensive logistics support ensuring timely and safe delivery of your orders worldwide with complete
            documentation assistance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {logisticsServices.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <Icon className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <CardTitle className="text-xl text-green-800">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 text-center">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Export Capabilities */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Export Capabilities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">3</div>
              <div className="text-lg text-gray-700">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">30+</div>
              <div className="text-lg text-gray-700">Export Orders</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">26MT</div>
              <div className="text-lg text-gray-700">Container Capacity</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-lg text-gray-700">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-800">Export Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-6">
              <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold">Export License</h3>
              <p className="text-sm text-gray-600">Government Approved</p>
            </Card>
            <Card className="p-6">
              <CheckCircle className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold">BIS Certified</h3>
              <p className="text-sm text-gray-600">Indian Standards</p>
            </Card>
            <Card className="p-6">
              <Package className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold">Phytosanitary</h3>
              <p className="text-sm text-gray-600">Plant Health Certificate</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-green-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Export?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Partner with us for reliable, sustainable fuel solutions delivered worldwide with comprehensive logistics
            support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                Get Export Quote
              </Button>
            </Link>
            <a href="https://wa.me/919445993338" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                WhatsApp Export Team
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
