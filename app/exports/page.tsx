import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Globe, Ship, Truck, Award, CheckCircle, Package } from "lucide-react"

export default function ExportsPage() {
  const exportProducts = [
    {
      category: "Cocopeat Products",
      products: ["Premium Quality 5kg Block", "High EC 5kg Block", "Low EC 5kg Block"],
      description: "Premium growing medium for international horticulture and agriculture markets",
      image: "/images/products/cocopeat-premium-5kg.jpg",
    },
    {
      category: "Charcoal Briquettes",
      products: ["Coconut Shell Charcoal Pillow", "Coconut Shell Charcoal Hexagonal", "Sheesha Coal", "Magic Coal"],
      description: "High-quality charcoal products for BBQ, grilling, and hookah markets worldwide",
      image: "/images/products/coconut-shell-charcoal-pillow.jpg",
    },
    {
      category: "Wood Coal",
      products: ["Traditional Wood Charcoal"],
      description: "Premium wood charcoal for authentic cooking and heating applications",
      image: "/images/products/wood-coal.jpg",
    },
    {
      category: "Coal Products",
      products: ["Indonesian Coal Bulk", "Indonesian Coal Crushed", "Mine Coal", "Pet Coke", "Met Coke"],
      description: "Industrial-grade coal products for power generation and manufacturing",
      image: "/images/products/indonesian-coal-bulk.jpg",
    },
    {
      category: "Carbon Products",
      products: ["Activated Carbon", "Starter Cube"],
      description: "Specialized carbon products for filtration and fire-starting applications",
      image: "/images/products/activated-carbon.jpg",
    },
  ]

  const exportMarkets = [
    {
      region: "Middle East",
      countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain"],
      icon: "🕌",
      description: "Strong presence in Gulf markets with reliable supply chains",
    },
    {
      region: "Europe",
      countries: ["Germany", "Netherlands", "Belgium", "France", "Italy", "Spain"],
      icon: "🏰",
      description: "Growing market presence with eco-friendly product demand",
    },
    {
      region: "Asia Pacific",
      countries: ["Malaysia", "Singapore", "Thailand", "Philippines", "Indonesia"],
      icon: "🌏",
      description: "Regional expansion with neighboring countries",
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
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Global Exports</h1>
              <p className="text-xl mb-8">
                Expanding our reach worldwide with premium eco-friendly fuel products and sustainable solutions. We
                export to Middle East, Europe, and Asia Pacific markets with reliable logistics support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                    Export Inquiry
                  </Button>
                </Link>
                <Link href="/products">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-green-600"
                  >
                    View Export Products
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image src="/placeholder.svg?height=400&width=600" alt="Global Exports" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Export Products */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Export Product Portfolio</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            We export all major products except Biomass Briquettes (90mm & 70mm), ensuring global availability of our
            premium eco-friendly solutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {exportMarkets.map((market, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-6xl mb-4">{market.icon}</div>
                  <CardTitle className="text-2xl text-green-800">{market.region}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{market.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Key Markets:</h4>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {market.countries.map((country, idx) => (
                        <Badge key={idx} variant="outline" className="text-green-600 border-green-600">
                          {country}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
              <div className="text-4xl font-bold text-green-600 mb-2">15+</div>
              <div className="text-lg text-gray-700">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Card className="p-6">
              <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold">Export License</h3>
              <p className="text-sm text-gray-600">Government Approved</p>
            </Card>
            <Card className="p-6">
              <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold">ISO 9001:2015</h3>
              <p className="text-sm text-gray-600">Quality Management</p>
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
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-green-600"
              >
                WhatsApp Export Team
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
