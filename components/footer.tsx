import Image from "next/image"
import Link from "next/link"
import { Leaf, Zap } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white pt-10 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-10 items-start">
          {/* Logo Section */}
          <div className="flex flex-col items-start md:col-span-1">
            <div className="relative w-full h-36 md:h-48 mb-4">
              <Image
                src="/images/logo/alhan-bio-fuels-logo-white.png"
                alt="Alhan Bio Fuels"
                fill
                className="object-contain"
                priority
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              Leading manufacturer and supplier of premium biomass briquettes, charcoal products, and sustainable fuel solutions.
            </p>
            <div className="flex space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Leaf className="h-4 w-4" />
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Zap className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xl font-bold mb-4">Products</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              {[
                "Biomass Briquettes",
                "Charcoal Briquettes",
                "Cocopeat Products",
                "Coal Products",
                "Carbon Products"
              ].map((product) => (
                <li key={product}>
                  <Link href="/products" className="hover:text-green-400">{product}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Info</h4>
            <div className="text-gray-300 space-y-2 text-sm">
              <a href="https://wa.me/919445993338" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 block">
                Phone: +91 94459 93338
              </a>
              <span>Landline: +91 4341 202 600</span>
              <a href="mailto:alhanbiofuels@gmail.com" className="hover:text-green-400 block">
                Email: alhanbiofuels@gmail.com
              </a>
              <a href="mailto:alhanbiofuels.finance@gmail.com" className="hover:text-green-400 block">
                Email: alhanbiofuels.finance@gmail.com
              </a>
              <a href="https://wa.me/919445993338" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 block">
                WhatsApp: +91 94459 93338
              </a>
            </div>

            <div className="text-gray-300 mt-4 text-sm">
              <p className="font-semibold mb-1">Factory Location:</p>
              <a
                href="https://maps.google.com/?q=No.110, Pochampalli SIPCOT, Parandapalli, Pochampalli Taluk, Krishnagiri District, Tamil Nadu, 635 206, India"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-400 block leading-snug"
              >
                No.110, 4th Cross Road, SIPCOT Industrial Park,<br />
                Parandampalli, Pochampalli,<br />
                Krishnagiri District, Tamil Nadu,<br />
                635 206, India
              </a>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-xl font-bold mb-4">Business Hours</h4>
            <div className="text-gray-300 space-y-1 text-sm">
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 9:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
              <p className="mt-2">24/7 WhatsApp Support</p>
            </div>
            <a
              href="https://maps.google.com/?q=No.110, Pochampalli SIPCOT, Parandapalli, Pochampalli Taluk, Krishnagiri District, Tamil Nadu, 635 206, India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 mt-4 rounded text-sm transition-colors"
            >
              📍 View on Map
            </a>
            {/*<div className="text-gray-300 mt-4 text-sm">
              <p className="font-semibold">Head of Administration:</p>
              <p>Mr. Mohammed Rizwan</p>
            </div>*/}
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-300 text-sm">
  &copy; 2025 Alhan Bio Fuels. All rights reserved. <br />
  <span className="text-gray-400">
    Developed by{" "}
    <a
      href="https://urooj-tech-solutions-kyp6f22.public.builtwithrocket.new/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:underline"
    >
      Urooj Tech Solutions
    </a>
  </span>
</div>

      </div>
    </footer>
  )
}
