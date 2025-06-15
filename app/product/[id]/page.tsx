"use client"

import { useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Download, ArrowLeft, Leaf, Zap, Shield, Truck } from "lucide-react"
import Link from "next/link"
import { products, exportProducts } from "@/lib/products-data"
import { EnquiryForm } from "@/components/enquiry-form"
import { ProductGallery } from "@/components/product-gallery"
import { Breadcrumb } from "@/components/breadcrumb"
import { ShareButton } from "@/components/share-button"
import Image from "next/image"


export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading product details...</div>}>
      <ProductPageContent params={params} />
    </Suspense>
  )
}

function ProductPageContent({ params }: { params: { id: string } }) {
  const searchParams = useSearchParams()
  const source = searchParams.get("source")

  // Fetch product based on source
  const product = source === "exports"
    ? exportProducts.find((p) => p.id === params.id)
    : products.find((p) => p.id === params.id)

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!product) {
    notFound()
  }

  const handleBrochureDownload = () => {
    if (product.brochure) {
      // Create a link element and trigger download
      const link = document.createElement("a")
      link.href = product.brochure
      link.download = `${product.name}-Brochure.pdf`
      link.target = "_blank"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else {
      // Fallback for products without brochures
      alert("Brochure not available for this product. Please contact us for more information.")
    }
  }

  // Prepare images for the gallery
  const galleryImages =
    product.images && product.images.length > 0
      ? product.images.map((src, index) => ({
          src: src || "/placeholder.svg?height=400&width=400",
          alt: `${product.name} view ${index + 1}`,
        }))
      : [
          { src: product.image || "/placeholder.svg?height=400&width=400", alt: product.name },
          { src: "/placeholder.svg?height=400&width=400&text=View+2", alt: `${product.name} view 2` },
          { src: "/placeholder.svg?height=400&width=400&text=View+3", alt: `${product.name} view 3` },
        ]

  // Breadcrumb items based on source
  const breadcrumbItems =
    source === "exports"
      ? [
          { label: "Exports", href: "/exports" },
          {
            label: product.category,
            href: `/exports#${product.category.toLowerCase().replace(/\s+/g, "-")}`,
          },
          { label: product.name, href: `/product/${product.id}?source=exports` },
        ]
      : [
          { label: "Products", href: "/products" },
          {
            label: product.category,
            href: `/products?category=${encodeURIComponent(product.category)}#${product.category.toLowerCase().replace(/\s+/g, "-")}`,
          },
          { label: product.name, href: `/product/${product.id}` },
        ]

  // Share URL based on source
  const shareUrl = source === "exports" ? `/product/${product.id}?source=exports` : `/product/${product.id}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href={source === "exports" ? "/exports" : "/products"}
              className="flex items-center gap-2 text-green-600 hover:text-green-700"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to {source === "exports" ? "Exports" : "Products"}</span>
            </Link>
            <div className="relative h-16 w-40 flex-shrink-0 scale-[1.5]">
              <Image
                src="/images/logo/alhan-bio-fuels-logo-new.png"
                alt="Alhan Bio Fuels Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumbItems} />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <ProductGallery images={galleryImages} productName={product.name} />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
                <p className="text-lg text-gray-600">{product.shortDescription}</p>
              </div>
              <ShareButton url={shareUrl} title={product.name} />
            </div>

            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-green-600 border-green-600">
                Min Order: {product.minOrder}
              </Badge>
              <Badge variant="outline">Unit: {product.unit}</Badge>
            </div>

            <Separator />

            {/* Key Features */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Key Features</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Leaf className="h-5 w-5 text-green-600" />
                  <span className="text-sm">100% Renewable</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-green-600" />
                  <span className="text-sm">High Efficiency</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Quality Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Fast Delivery</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Download Brochure */}
            <div>
              <Button
                variant="outline"
                className="w-full border-green-600 text-green-600 hover:bg-green-50"
                onClick={handleBrochureDownload}
              >
                <Download className="h-4 w-4 mr-2" />
                Download Product Brochure (PDF)
              </Button>
            </div>
          </div>
        </div>

        {/* Detailed Description */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Product Description</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">{product.detailedDescription}</p>

                <h4 className="text-lg font-semibold mb-3">Specifications:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="flex justify-between border-b pb-2">
                      <span className="font-medium">{spec.name}:</span>
                      <span className="text-gray-600">{spec.value}</span>
                    </div>
                  ))}
                </div>

                <h4 className="text-lg font-semibold mb-3">Applications:</h4>
                <ul className="list-disc list-inside space-y-1 mb-6">
                  {product.applications.map((app, index) => (
                    <li key={index} className="text-gray-700">
                      {app}
                    </li>
                  ))}
                </ul>

                <h4 className="text-lg font-semibold mb-3">Benefits:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="text-gray-700">
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enquiry Form */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Send Enquiry</CardTitle>
              <p className="text-gray-600">
                Interested in {product.name}? Fill out the form below and we'll get back to you shortly.
              </p>
            </CardHeader>
            <CardContent>
              <EnquiryForm product={product} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
