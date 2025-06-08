"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone, Mail, Leaf } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Send Enquiry", href: "/enquiry" },
  ]

  return (
    <nav className="bg-white shadow-lg border-b-2 border-green-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-green-800">Alhan Bio Fuels</h1>
              <p className="text-xs text-gray-600">Powering Industries Preserving Nature</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors ${
                  item.name === "Send Enquiry"
                    ? "bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    : "text-gray-700 hover:text-green-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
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
              <span className="text-gray-700">{/*+91 94459 933388*/}</span>
            </a>
            <a
              href="mailto:alhanbiofuels@gmail.com"
              className="flex items-center space-x-2 text-sm hover:text-green-600 transition-colors"
            >
              <Mail className="h-4 w-4 text-green-600" />
              <span className="text-gray-700">{/*alhanbiofuels@gmail.com*/}</span>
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
                <Link href="/" className="flex items-center space-x-2 mb-6">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                    <Leaf className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xl font-bold text-green-800">Alhan Bio Fuels</span>
                </Link>

                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`font-medium text-lg transition-colors ${
                      item.name === "Send Enquiry"
                        ? "bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-center"
                        : "text-gray-700 hover:text-green-600"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}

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
                    href="mailto:alhanbiofuels@gmail.com"
                    className="flex items-center space-x-2 hover:text-green-600 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">alhanbiofuels@gmail.com</span>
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
