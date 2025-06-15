"use client"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Ship, Truck, Award, CheckCircle, Package, Globe, Star } from "lucide-react"
import { exportProducts } from "@/lib/products-data"

export default function ExportsPage() {
  // Group export products by category
  const productsByCategory = exportProducts.reduce(
    (acc, product) => {
      if (!acc[product.category]) acc[product.category] = []
      acc[product.category].push(product)
      return acc
    },
    {} as Record<string, typeof exportProducts>,
  )

  const categories = Object.keys(productsByCategory)

  const exportMarkets = [
    {
      region: "Middle East",
      countries: [
        { name: "United Arab Emirates", flag: "🇦🇪", capital: "Dubai" },
        { name: "Qatar", flag: "🇶🇦", capital: "Doha" },
        { name: "Egypt", flag: "🇪🇬", capital: "Cairo" },
        { name: "Iran", flag: "🇮🇷", capital: "Tehran" },
        { name: "Saudi Arabia", flag: "🇸🇦", capital: "Riyadh" },
        { name: "Kuwait", flag: "🇰🇼", capital: "Kuwait City" },
      ],
      icon: "🕌",
      color: "from-amber-500 to-orange-600",
      description:
        "Strong demand for premium charcoal products and sustainable fuel solutions across the Middle East region",
      highlights: [
        "High-quality BBQ charcoal",
        "Industrial coal products",
        "Eco-friendly alternatives",
        "Hookah charcoal specialty",
      ],
      stats: { customers: "25+", orders: "150+", satisfaction: "98%" },
    },
    {
      region: "Europe",
      countries: [
        { name: "United Kingdom", flag: "🇬🇧", capital: "London" },
        { name: "Germany", flag: "🇩🇪", capital: "Berlin" },
        { name: "Netherlands", flag: "🇳🇱", capital: "Amsterdam" },
        { name: "France", flag: "🇫🇷", capital: "Paris" },
        { name: "Belgium", flag: "🇧🇪", capital: "Brussels" },
        { name: "Italy", flag: "🇮🇹", capital: "Rome" },
      ],
      icon: "🏰",
      color: "from-blue-500 to-indigo-600",
      description: "Growing market presence with increasing demand for eco-friendly and sustainable fuel products",
      highlights: [
        "Sustainable biomass solutions",
        "Premium cocopeat for horticulture",
        "Carbon-neutral alternatives",
        "Organic growing media",
      ],
      stats: { customers: "20+", orders: "120+", satisfaction: "96%" },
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
            to European and Middle Eastern markets with reliable logistics support.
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

          {/* Product Categories */}
          {!Object.keys(productsByCategory).length ? (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-600 mb-4">No export products available</h3>
              <p className="text-gray-500 mb-6">Please check back later for updates.</p>
            </div>
          ) : (
            Object.entries(productsByCategory).map(([category, categoryProducts]) => (
              <div key={category} id={category.toLowerCase().replace(/\s+/g, "-")} className="mb-20">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-3xl font-bold text-green-800">{category}</h3>
                  <Badge variant="outline" className="text-lg px-4 py-2">
                    {categoryProducts.length} Product{categoryProducts.length !== 1 ? "s" : ""}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {categoryProducts.map((product) => (
                    <Card key={product.id} className="hover:shadow-lg transition-shadow duration-300">
                      <CardHeader className="p-0">
                        <div className="relative h-48 w-full">
                          <Image
                            src={product.images?.[0] || product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-cover rounded-t-lg"
                          />
                          <Badge className="absolute top-2 right-2 bg-green-600">{product.category}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4">
                        <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                        <p className="text-gray-600 text-sm line-clamp-3 mb-3">{product.shortDescription}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-green-600 font-medium">Min: {product.minOrder}</span>
                          <span className="text-sm text-gray-500">{product.unit}</span>
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <Link href={`/product/${product.id}?source=exports`} className="w-full">
                          <Button className="w-full bg-green-600 hover:bg-green-700">View Details & Enquire</Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            ))
          )}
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {exportMarkets.map((market, index) => (
              <Card key={index} className="hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                <div className={`bg-gradient-to-r ${market.color} p-6 text-white`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{market.icon}</div>
                      <div>
                        <h3 className="text-2xl font-bold">{market.region}</h3>
                        <p className="opacity-90">{market.countries.length} Countries Served</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{market.stats.customers}</div>
                      <div className="text-sm opacity-90">Happy Customers</div>
                    </div>
                  </div>
                  <p className="text-white/90 leading-relaxed">{market.description}</p>
                </div>

                <CardContent className="p-6 space-y-6">
                  {/* Countries Grid */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Globe className="h-5 w-5 text-green-600" />
                      Key Markets
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {market.countries.map((country, idx) => (
                        <div
                          key={idx}
                          className="bg-gray-50 px-3 py-3 rounded-lg hover:bg-green-50 transition-colors group cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{country.flag}</span>
                            <div>
                              <div className="text-sm font-medium text-gray-700 group-hover:text-green-700">
                                {country.name}
                              </div>
                              <div className="text-xs text-gray-500">{country.capital}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Popular Products */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Star className="h-5 w-5 text-blue-600" />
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

                  {/* Stats */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-green-600">{market.stats.orders}</div>
                        <div className="text-xs text-gray-600">Export Orders</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-blue-600">{market.stats.satisfaction}</div>
                        <div className="text-xs text-gray-600">Satisfaction</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-purple-600">24/7</div>
                        <div className="text-xs text-gray-600">Support</div>
                      </div>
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
                <div className="text-4xl font-bold mb-2">6</div>
                <div className="text-sm opacity-90">Countries Served</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2</div>
                <div className="text-sm opacity-90">Continents</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">270+</div>
                <div className="text-sm opacity-90">Export Orders</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">97%</div>
                <div className="text-sm opacity-90">Customer Satisfaction</div>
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
              <div className="text-4xl font-bold text-green-600 mb-2">6</div>
              <div className="text-lg text-gray-700">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">270+</div>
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
