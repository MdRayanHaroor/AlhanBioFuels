import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { products } from "@/lib/products-data"
import { Navbar } from "@/components/navbar"
import { HeroSlider } from "@/components/hero-slider"
import { Leaf, Zap, Shield, Award, Users, Globe } from "lucide-react"

export default function HomePage() {
  // Group products by category
  const productsByCategory = products.reduce(
    (acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = []
      }
      acc[product.category].push(product)
      return acc
    },
    {} as Record<string, typeof products>,
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navbar />

      {/* Hero Slider */}
      <div className="relative z-30">
        <HeroSlider />
      </div>

      {/* About Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">About Alhan Bio Fuels</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading manufacturer and supplier of premium biomass briquettes, charcoal products, and sustainable fuel
              solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-green-800">Our Mission</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                At Alhan Bio Fuels, we are committed to providing sustainable, high-quality biomass and charcoal
                products that contribute to a cleaner environment while meeting the diverse energy needs of our
                customers. We specialize in manufacturing premium biomass briquettes, coconut shell charcoal, cocopeat,
                and various coal products.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                With years of experience in the renewable energy sector, we have established ourselves as a trusted
                supplier to industries, businesses, and individuals seeking eco-friendly fuel alternatives. Our products
                are manufactured using advanced technology and strict quality control measures to ensure consistent
                performance and reliability.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-green-800">Quality Assured</h4>
                  <p className="text-sm text-gray-600">ISO certified products</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-blue-800">Expert Team</h4>
                  <p className="text-sm text-gray-600">Experienced professionals</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-lg">
                <h4 className="text-xl font-semibold mb-4 text-gray-800">Why Choose Us?</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Leaf className="h-5 w-5 text-green-600" />
                    <span className="text-gray-700">100% Natural and Eco-friendly Products</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    <span className="text-gray-700">High Energy Efficiency and Performance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700">Quality Guaranteed with Certifications</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-purple-600" />
                    <span className="text-gray-700">Global Supply Chain and Logistics</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h5 className="text-2xl font-bold text-green-600">45</h5>
                  <p className="text-sm text-gray-600">Happy Customers</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h5 className="text-2xl font-bold text-blue-600">18</h5>
                  <p className="text-sm text-gray-600">Product Lines</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h5 className="text-2xl font-bold text-purple-600">10+</h5>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products by Category */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Product Categories</h3>

          {Object.entries(productsByCategory).map(([category, categoryProducts]) => (
            <div key={category} className="mb-16" id={category.toLowerCase().replace(/\s+/g, "-")}>
              <h4 className="text-2xl font-semibold mb-8 text-green-800 border-b-2 border-green-200 pb-2">
                {category}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {categoryProducts.map((product) => (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="p-0">
                      <div className="relative h-48 w-full">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover rounded-t-lg"
                        />
                        <Badge className="absolute top-2 right-2 bg-green-600">{product.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                      <p className="text-gray-600 text-sm line-clamp-3">{product.shortDescription}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm text-green-600 font-medium">Min Order: {product.minOrder}</span>
                        <span className="text-sm text-gray-500">{product.unit}</span>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Link href={`/product/${product.id}`} className="w-full">
                        <Button className="w-full bg-green-600 hover:bg-green-700">View Details & Enquire</Button>
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <Image
                src="/images/logo/alhan-bio-fuels-logo-white.png"
                alt="Alhan Bio Fuels"
                width={200}
                height={90}
                className="h-90 w-40 mb-4"
              />
              <p className="text-gray-300 mb-4">
                Leading manufacturer and supplier of premium biomass briquettes, charcoal products, and sustainable fuel
                solutions.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <Leaf className="h-4 w-4" />
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Zap className="h-4 w-4" />
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/products" className="hover:text-green-400">
                    Biomass Briquettes
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-green-400">
                    Charcoal Briquettes
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-green-400">
                    Cocopeat Products
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-green-400">
                    Coal Products
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-green-400">
                    Carbon Products
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">Contact Info</h4>
              <a
                href="https://wa.me/919445993338"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-400 block mb-2"
              >
                Phone: +91 94459 93338
              </a>
              <a target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400 block mb-2">
                Landline: +91 4341 202 600
              </a>
              <a href="mailto:alhanbiofuels@gmail.com" className="text-gray-300 hover:text-green-400 block mb-2">
                Email: alhanbiofuels@gmail.com
              </a>
              <a
                href="https://wa.me/919445993338"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-400 block mb-2"
              >
                WhatsApp: +91 94459 93338
              </a>
              <div className="text-gray-300 mt-4">
                <p className="font-semibold mb-2">Factory Location:</p>
                <a
                  href="https://maps.google.com/?q=No.110, Pochampalli SIPCOT, Parandapalli, Pochampalli Taluk, Krishnagiri District, Tamil Nadu, 635 206, India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-green-400 transition-colors"
                >
                  No.110, 4th Cross Road, SIPCOT Industrial Park,
                  <br />
                  Parandapalli, Pochampalli,
                  <br />
                  Krishnagiri District, Tamil Nadu,
                  <br />
                  635 206, India
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">Business Hours</h4>
              <p className="text-gray-300">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-300">Saturday: 9:00 AM - 4:00 PM</p>
              <p className="text-gray-300">Sunday: Closed</p>
              <p className="text-gray-300 mt-4">24/7 WhatsApp Support</p>
              <div className="mt-4">
                <a
                  href="https://maps.google.com/?q=No.110, Pochampalli SIPCOT, Parandapalli, Pochampalli Taluk, Krishnagiri District, Tamil Nadu, 635 206, India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm transition-colors"
                >
                  📍 View on Map
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-300">&copy; 2025 Alhan Bio Fuels. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
