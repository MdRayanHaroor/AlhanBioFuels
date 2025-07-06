"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navbar } from "@/components/navbar"
import { products } from "@/lib/products-data"
import { sendGeneralEnquiry } from "@/lib/actions"
import { useToast } from "@/hooks/use-toast"
import { Mail, Package, User, Building, MessageSquare, Phone } from "lucide-react"

export default function EnquiryPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState("")
  const { toast } = useToast()

  // Group products by category for better organization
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

  // Function to extract numeric value from minOrder (e.g., "20 tons" -> 20)
  const getMinOrderValue = (minOrder: string): number => {
    const match = minOrder.match(/^\d+(\.\d+)?/) // Extract number (including decimals)
    return match ? parseFloat(match[0]) : 0
  }

  // Debugging: Log selected product changes
  useEffect(() => {
    console.log("Selected product ID:", selectedProduct)
    const details = products.find((p) => p.id === selectedProduct)
    console.log("Selected product details:", details)
  }, [selectedProduct])

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)

    const productId = formData.get("productId") as string
    const quantity = parseFloat(formData.get("quantity") as string)
    const selectedProductDetails = products.find((p) => p.id === productId)

    // Validate quantity against minOrder
    if (selectedProductDetails) {
      const minOrderValue = getMinOrderValue(selectedProductDetails.minOrder)
      if (isNaN(quantity) || quantity < minOrderValue) {
        toast({
          title: "Invalid Quantity",
          description: `The quantity must be at least ${selectedProductDetails.minOrder} for ${selectedProductDetails.name}.`,
          variant: "destructive",
        })
        setIsSubmitting(false)
        return
      }
    }

    try {
      const result = await sendGeneralEnquiry(formData)

      if (result.success) {
        toast({
          title: "Enquiry Sent Successfully!",
          description: "We'll get back to you within 24 hours.",
        })
        // Reset form
        const form = document.getElementById("general-enquiry-form") as HTMLFormElement
        form?.reset()
        setSelectedProduct("")
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to send enquiry. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send enquiry. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedProductDetails = products.find((p) => p.id === selectedProduct)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Send an Enquiry</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get detailed information about our products and request custom quotes for your specific requirements
          </p>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl flex items-center justify-center gap-2">
                <MessageSquare className="h-8 w-8 text-green-600" />
                Product Enquiry Form
              </CardTitle>
              <p className="text-gray-600 mt-2">
                Fill out the form below with your requirements and we'll provide you with detailed information and
                pricing
              </p>
            </CardHeader>
            <CardContent className="p-8">
              <form id="general-enquiry-form" action={handleSubmit} className="space-y-8">
                {/* Product Selection */}
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Package className="h-6 w-6 text-green-600" />
                    Product Selection
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
  <Label htmlFor="product">Select Product *</Label>
  <Select
    name="productId"
    value={selectedProduct}
    onValueChange={setSelectedProduct} // Simplified
    required
  >
    <SelectTrigger className="mt-1">
      <SelectValue placeholder="Choose a product">
        {selectedProduct 
          ? `${products.find(p => p.id === selectedProduct)?.name} (${products.find(p => p.id === selectedProduct)?.category})`
          : "Choose a product"
        }
      </SelectValue>
    </SelectTrigger>
    <SelectContent>
      {Object.entries(productsByCategory).map(([category, categoryProducts]) => (
        <div key={category}>
          <div className="px-4 py-2 text-sm text-gray-500 font-medium">{category}</div>
          {categoryProducts.map((product) => (
            <SelectItem key={product.id} value={product.id}>
              {product.name} ({product.category})
            </SelectItem>
          ))}
        </div>
      ))}
    </SelectContent>
  </Select>
</div>

                    <div>
                      <Label htmlFor="quantity">Required Quantity *</Label>
                      <Input
                        id="quantity"
                        name="quantity"
                        type="number"
                        required
                        className="mt-1"
                        placeholder={
                          selectedProductDetails ? `Min: ${selectedProductDetails.minOrder}` : "Enter quantity"
                        }
                        min={selectedProductDetails ? getMinOrderValue(selectedProductDetails.minOrder) : 0}
                        step="0.1"
                      />
                    </div>
                  </div>

                  {/* Product Details Display */}
                  {selectedProductDetails && (
                    <div className="mt-4 p-4 bg-white rounded-lg border">
                      <h4 className="font-semibold text-green-800 mb-2">{selectedProductDetails.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{selectedProductDetails.shortDescription}</p>
                      <div className="flex gap-4 text-sm">
                        <span className="text-green-600 font-medium">Min Order: {selectedProductDetails.minOrder}</span>
                        <span className="text-gray-500">Unit: {selectedProductDetails.unit}</span>
                        <span className="text-blue-600">Category: {selectedProductDetails.category}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Contact Information */}
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <User className="h-6 w-6 text-blue-600" />
                    Contact Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" name="name" required className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" name="email" type="email" required className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" name="phone" type="tel" required className="mt-1" 
                      placeholder="+91 9876543210"
                      pattern="^(\+?\d{1,3}[\s-]?)?\d{10}$"
                      />
                    </div>

                    <div>
                      <Label htmlFor="whatsapp">WhatsApp Number</Label>
                      <Input id="whatsapp" name="whatsapp" type="tel" className="mt-1" 
                      placeholder="+91 9876543210"
                      pattern="^(\+?\d{1,3}[\s-]?)?\d{10}$"
                      />
                    </div>
                  </div>
                </div>

                {/* Business Information */}
                <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Building className="h-6 w-6 text-purple-600" />
                    Business Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="company">Company Name</Label>
                      <Input id="company" name="company" className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="industry">Industry Type</Label>
                      <Select name="industry">
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="power-generation">Power Generation</SelectItem>
                          <SelectItem value="hospitality">Hospitality & Restaurants</SelectItem>
                          <SelectItem value="agriculture">Agriculture</SelectItem>
                          <SelectItem value="construction">Construction</SelectItem>
                          <SelectItem value="export-import">Export/Import</SelectItem>
                          <SelectItem value="retail">Retail/Distribution</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="location">Delivery Location *</Label>
                      <Input
                        id="location"
                        name="location"
                        required
                        className="mt-1"
                        placeholder="City, State, Country"
                      />
                    </div>

                    <div>
                      <Label htmlFor="urgency">Urgency Level</Label>
                      <Select name="urgency">
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select urgency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate (Within 1 week)</SelectItem>
                          <SelectItem value="urgent">Urgent (Within 2 weeks)</SelectItem>
                          <SelectItem value="normal">Normal (Within 1 month)</SelectItem>
                          <SelectItem value="flexible">Flexible (No specific timeline)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Additional Requirements */}
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Mail className="h-6 w-6 text-gray-600" />
                    Additional Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <Label htmlFor="budget">Budget Range (Optional)</Label>
                      <Select name="budget">
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-50k">Under ₹50,000</SelectItem>
                          <SelectItem value="50k-2l">₹50,000 - ₹2,00,000</SelectItem>
                          <SelectItem value="2l-5l">₹2,00,000 - ₹5,00,000</SelectItem>
                          <SelectItem value="5l-10l">₹5,00,000 - ₹10,00,000</SelectItem>
                          <SelectItem value="10l-25l">₹10,00,000 - ₹25,00,000</SelectItem>
                          <SelectItem value="over-25l">Over ₹25,00,000</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="frequency">Purchase Frequency</Label>
                      <Select name="frequency">
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="How often do you purchase?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="one-time">One-time purchase</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="quarterly">Quarterly</SelectItem>
                          <SelectItem value="annually">Annually</SelectItem>
                          <SelectItem value="ongoing">Ongoing requirement</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Detailed Requirements & Questions</Label>
                    <Textarea
                      id="message"
                      name="message"
                      className="mt-1"
                      rows={5}
                      placeholder="Please provide detailed information about your requirements, specifications, quality standards, delivery preferences, or any specific questions you have about our products..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <Button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 px-12 py-3 text-lg"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending Enquiry..." : "Send Enquiry"}
                  </Button>
                  <p className="text-sm text-gray-600 mt-4">
                    We'll respond to your enquiry within 24 hours with detailed information and pricing
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Need Immediate Assistance?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
            >
              <MessageSquare className="h-12 w-12 text-green-600" />
              <h3 className="font-semibold">WhatsApp Chat</h3>
              <p className="text-sm text-gray-600">Instant messaging support</p>
            </a>

            <a
              href="tel:+919876543210"
              className="flex flex-col items-center gap-3 p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <Phone className="h-12 w-12 text-blue-600" />
              <h3 className="font-semibold">Call Directly</h3>
              <p className="text-sm text-gray-600">Speak with our experts</p>
            </a>

            <a
              href="mailto:alhanbiofuels@gmail.com"
              className="flex flex-col items-center gap-3 p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
            >
              <Mail className="h-12 w-12 text-purple-600" />
              <h3 className="font-semibold">Email Us</h3>
              <p className="text-sm text-gray-600">Detailed inquiries</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
