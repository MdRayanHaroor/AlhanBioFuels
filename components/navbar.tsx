"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone, Mail, ChevronDown } from "lucide-react"
import { products } from "@/lib/products-data"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false)
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const categoryTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Group products by category for dropdown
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

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Export Products", href: "/exports" },
    { name: "Investors", href: "/investors" },
  ]

  // Clear timeout when component unmounts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      if (categoryTimeoutRef.current) {
        clearTimeout(categoryTimeoutRef.current)
      }
    }
  }, [])

  const handleDropdownEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    setIsProductsDropdownOpen(true)
  }

  const handleDropdownLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      setIsProductsDropdownOpen(false)
      setExpandedCategory(null)
    }, 300)
  }

  return (
    <nav className="bg-white shadow-lg border-b-2 border-green-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative h-16 w-40 flex-shrink-0 scale-[1.5]">
              <Image
                src="/images/logo/alhan-bio-fuels-logo-new.png"
                alt="Alhan Bio Fuels Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="font-medium transition-colors text-gray-700 hover:text-green-600">
              Home
            </Link>

            <Link href="/about" className="font-medium transition-colors text-gray-700 hover:text-green-600">
              About
            </Link>

            {/* Products Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
            >
              <button className="flex items-center gap-1 font-medium text-gray-700 hover:text-green-600 transition-colors">
                Our Products
                {/*<ChevronDown className="h-4 w-4" />*/}
              </button>

              {/* Dropdown Menu */}
              {isProductsDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50 transition-opacity duration-300">
                  <div className="p-4">
                    <div className="mb-4">
                      <Link
                        href="/products"
                        className="block text-lg font-semibold text-green-800 hover:text-green-600 border-b border-gray-200 pb-2"
                        onClick={() => {
                          setIsProductsDropdownOpen(false)
                          setExpandedCategory(null)
                        }}
                      >
                        View All Products
                      </Link>
                    </div>

                    {Object.entries(productsByCategory).map(([category, categoryProducts]) => (
                      <div
                        key={category}
                        className="mb-4 last:mb-0"
                        onMouseEnter={() => {
                          if (categoryTimeoutRef.current) {
                            clearTimeout(categoryTimeoutRef.current)
                          }
                          categoryTimeoutRef.current = setTimeout(() => {
                            setExpandedCategory(category)
                          }, 300)
                        }}
                        onMouseLeave={() => {
                          if (categoryTimeoutRef.current) {
                            clearTimeout(categoryTimeoutRef.current)
                          }
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between w-full text-left font-medium text-gray-800 hover:text-green-600 transition-colors py-1">
                            {category}
                            <ChevronDown
                              className={`h-3 w-3 transition-transform duration-300 ${expandedCategory === category ? "rotate-180" : ""}`}
                            />
                          </div>

                          {/* Category Products Submenu - Shows on Hover with slower transition */}
                          {expandedCategory === category && (
                            <div className="ml-4 mt-2 space-y-1 animate-in fade-in duration-300">
                              {categoryProducts.slice(0, 5).map((product) => (
                                <Link
                                  key={product.id}
                                  href={`/product/${product.id}`}
                                  className="block text-sm text-gray-600 hover:text-green-600 hover:bg-green-50 px-2 py-1 rounded transition-colors duration-200"
                                  onClick={() => {
                                    setIsProductsDropdownOpen(false)
                                    setExpandedCategory(null)
                                  }}
                                >
                                  {product.name}
                                </Link>
                              ))}
                              {categoryProducts.length > 5 && (
                                <Link
                                  href="/products"
                                  className="block text-sm text-green-600 hover:text-green-700 px-2 py-1 font-medium transition-colors duration-200"
                                  onClick={() => {
                                    setIsProductsDropdownOpen(false)
                                    setExpandedCategory(null)
                                  }}
                                >
                                  View all {categoryProducts.length} products →
                                </Link>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/exports"
              className="flex items-center gap-1 font-medium text-gray-700 hover:text-green-600 transition-colors"
            >
              Export Products
            </Link>

            <Link href="/investors" className="font-medium transition-colors text-gray-700 hover:text-green-600">
              Investors
            </Link>

            <Link href="/contact" className="font-medium transition-colors text-gray-700 hover:text-green-600">
              Contact
            </Link>

            <Link
              href="/enquiry"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium transition-colors"
            >
              Send Enquiry
            </Link>
          </div>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/919445993338"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-sm hover:text-green-600 transition-colors"
            >
              <Phone className="h-4 w-4 text-green-600" />
              <span className="text-gray-700"></span>
            </a>
            <a
              href="mailto:alhanbiofuels.finance@gmail.com"
              className="flex items-center space-x-2 text-sm hover:text-green-600 transition-colors"
            >
              <Mail className="h-4 w-4 text-green-600" />
              <span className="text-gray-700"></span>
            </a>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-6 mt-6">
                {/*<Link href="/" className="flex items-center space-x-2 mb-6">
                  <div className="fixed  h-8 w-32 flex-shrink-0">
                    <Image
                      src="/images/logo/alhan-bio-fuels-logo-new.png"
                      alt="Alhan Bio Fuels Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                </Link>
                */}

                <Link
                  href="/"
                  className="font-medium text-lg text-gray-700 hover:text-green-600"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>

                <Link
                  href="/about"
                  className="font-medium text-lg text-gray-700 hover:text-green-600"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>

                {/* Mobile Products Menu - Direct Link */}
                <Link
                  href="/products"
                  className="font-medium text-lg text-gray-700 hover:text-green-600"
                  onClick={() => setIsOpen(false)}
                >
                  Our Products
                </Link>

                <Link
                  href="/exports"
                  className="font-medium text-lg text-gray-700 hover:text-green-600"
                  onClick={() => setIsOpen(false)}
                >
                  Exports
                </Link>

                <Link
                  href="/investors"
                  className="font-medium text-lg text-gray-700 hover:text-green-600"
                  onClick={() => setIsOpen(false)}
                >
                  Investors
                </Link>

                <Link
                  href="/contact"
                  className="font-medium text-lg text-gray-700 hover:text-green-600"
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </Link>

                <Link
                  href="/enquiry"
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-center font-medium transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Send Enquiry
                </Link>

                <div className="border-t pt-6 space-y-4">
                  <a
                    href="https://wa.me/919445993338"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 hover:text-green-600 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">+91 94459 93338</span>
                  </a>
                  <a
                    href="tel:+914341202600"
                    className="flex items-center space-x-2 hover:text-green-600 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-blue-600" />
                    <span className="text-gray-700">+91 4341 202 600</span>
                  </a>
                  <a
                    href="mailto:alhanbiofuels@gmail.com"
                    className="flex items-center space-x-2 hover:text-green-600 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">alhanbiofuels.finance@gmail.com</span>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
