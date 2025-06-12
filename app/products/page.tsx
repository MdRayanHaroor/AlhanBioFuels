"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"
import { products } from "@/lib/products-data"
import { Navbar } from "@/components/navbar"
import { Search, X } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const router = useRouter()
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")

  // Scroll to category section if category parameter is present
  useEffect(() => {
    if (categoryParam) {
      const categoryId = categoryParam.toLowerCase().replace(/\s+/g, "-")
      const element = document.getElementById(categoryId)
      if (element) {
        setTimeout(() => {
          const elementPosition = element.offsetTop
          const offsetPosition = elementPosition - 100 // 100px offset from top
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          })
        }, 100)
      }
    } else {
      // Scroll to top if no category parameter
      window.scrollTo(0, 0)
    }
  }, [categoryParam])

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products
    const query = searchQuery.toLowerCase()
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query),
    )
  }, [searchQuery])

  const productsByCategory = filteredProducts.reduce(
    (acc, product) => {
      if (!acc[product.category]) acc[product.category] = []
      acc[product.category].push(product)
      return acc
    },
    {} as Record<string, typeof products>,
  )

  const categories = Object.keys(productsByCategory)

  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return []
    const query = searchQuery.toLowerCase()
    return products
      .filter((product) => product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query))
      .slice(0, 8)
  }, [searchQuery])

  const handleSearchSelect = (product: any) => {
    setSearchQuery("")
    setIsSearchOpen(false)
    setHighlightedIndex(-1)
    router.push(`/product/${product.id}`)
  }

  const clearSearch = () => {
    setSearchQuery("")
    setIsSearchOpen(false)
    setHighlightedIndex(-1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navbar />

      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Products</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Discover our comprehensive range of premium biomass briquettes, charcoal products, cocopeat, and sustainable
            fuel solutions
          </p>

          {/* Search Bar with Suggestions */}
          <div className="max-w-md mx-auto relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 z-10" />
              <Input
                placeholder="Search products..."
                className="pl-10 pr-10 bg-white text-gray-800"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setIsSearchOpen(e.target.value.length > 0)
                  setHighlightedIndex(-1)
                }}
                onFocus={() => setIsSearchOpen(searchQuery.length > 0)}
                onBlur={() => {
                  setTimeout(() => setIsSearchOpen(false), 200)
                }}
                onKeyDown={(e) => {
                  if (!isSearchOpen || searchSuggestions.length === 0) return
                  if (e.key === "ArrowDown") {
                    e.preventDefault()
                    setHighlightedIndex((prev) => (prev < searchSuggestions.length - 1 ? prev + 1 : 0))
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault()
                    setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : searchSuggestions.length - 1))
                  } else if (e.key === "Enter" && highlightedIndex >= 0) {
                    e.preventDefault()
                    handleSearchSelect(searchSuggestions[highlightedIndex])
                  }
                }}
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 z-10"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {isSearchOpen && searchSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-64 overflow-y-auto">
                <div className="p-2">
                  <div className="text-xs font-semibold text-gray-500 mb-2 px-2">Products</div>
                  {searchSuggestions.map((product, index) => (
                    <button
                      key={product.id}
                      onClick={() => handleSearchSelect(product)}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center gap-3 ${
                        index === highlightedIndex ? "bg-gray-100" : "hover:bg-gray-50"
                      }`}
                      tabIndex={-1}
                    >
                      <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                        <Search className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.category}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isSearchOpen && searchQuery && searchSuggestions.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                <div className="p-4 text-center text-gray-500">No products found for "{searchQuery}"</div>
              </div>
            )}
          </div>

          {searchQuery && (
            <div className="mt-4 text-lg">
              Found {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
              {searchQuery && ` for "${searchQuery}"`}
            </div>
          )}
        </div>
      </section>

      {!searchQuery && (
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Product Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {categories.map((category) => (
                <Card key={category} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl text-green-800">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{productsByCategory[category].length} products available</p>
                    <div className="space-y-2">
                      {productsByCategory[category].slice(0, 3).map((product) => (
                        <div key={product.id} className="text-sm text-gray-500">
                          • {product.name}
                        </div>
                      ))}
                      {productsByCategory[category].length > 3 && (
                        <div className="text-sm text-gray-500">
                          • And {productsByCategory[category].length - 3} more...
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      className="w-full border-green-600 text-green-600 hover:bg-green-50"
                      onClick={() => {
                        const element = document.getElementById(category.toLowerCase().replace(/\s+/g, "-"))
                        if (element) {
                          const elementPosition = element.offsetTop
                          const offsetPosition = elementPosition - 100 // 100px offset from top

                          window.scrollTo({
                            top: offsetPosition,
                            behavior: "smooth",
                          })
                        }
                      }}
                    >
                      View {category}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 px-4">
        <div className="container mx-auto">
          {Object.entries(productsByCategory).length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-600 mb-4">No products found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search terms</p>
              <Button onClick={clearSearch} variant="outline">
                Clear Search
              </Button>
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
                        <Link href={`/product/${product.id}`} className="w-full">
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

      <section className="py-16 px-4 bg-green-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Need Custom Solutions?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We offer customized biomass and charcoal solutions tailored to your specific requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                Contact Our Experts
              </Button>
            </Link>
            <a href="https://wa.me/919445993338" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-green-600"
              >
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
