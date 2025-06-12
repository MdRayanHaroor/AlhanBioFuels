import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { FloatingActionButton } from "@/components/floating-action-button"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Alhan Bio Fuels - Powering Industries Preserving Nature",
  description:
    "Leading manufacturer and supplier of premium biomass briquettes, charcoal products, and sustainable fuel solutions",
  generator: "v0.dev",
  icons: {
    icon: [
      { url: "/images/logo/alhan-bio-fuels-icon.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo/alhan-bio-fuels-icon.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/images/logo/alhan-bio-fuels-icon.png",
    apple: "/images/logo/alhan-bio-fuels-icon.png",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/images/logo/alhan-bio-fuels-icon.png",
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Footer />
          <FloatingActionButton />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
