"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Building, Package } from "lucide-react"
import { sendEnquiry } from "@/lib/actions"
import { useToast } from "@/hooks/use-toast"

interface Product {
  id: string
  name: string
  unit: string
  minOrder: string
}

interface EnquiryFormProps {
  product: Product
}

export function EnquiryForm({ product }: EnquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)

    try {
      const result = await sendEnquiry(formData)

      if (result.success) {
        toast({
          title: "Enquiry Sent Successfully!",
          description: "We'll get back to you within 24 hours.",
        })
        // Reset form
        const form = document.getElementById("enquiry-form") as HTMLFormElement
        form?.reset()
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

  return (
    <form id="enquiry-form" action={handleSubmit} className="space-y-6">
      <input type="hidden" name="productId" value={product.id} />
      <input type="hidden" name="productName" value={product.name} />

      {/* Product Info */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="h-5 w-5 text-green-600" />
            <span className="font-semibold text-green-800">Product: {product.name}</span>
          </div>
          <p className="text-sm text-green-700">
            Unit: {product.unit} | Min Order: {product.minOrder}
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Contact Information
          </h4>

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
            <Input id="phone" name="phone" type="tel" required className="mt-1" />
          </div>

          <div>
            <Label htmlFor="company">Company Name</Label>
            <Input id="company" name="company" className="mt-1" />
          </div>
        </div>

        {/* Business Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold flex items-center gap-2">
            <Building className="h-5 w-5" />
            Business Details
          </h4>

          <div>
            <Label htmlFor="quantity">Required Quantity *</Label>
            <Input
              id="quantity"
              name="quantity"
              type="number"
              required
              className="mt-1"
              placeholder={`Min: ${product.minOrder}`}
            />
          </div>

          <div>
            <Label htmlFor="urgency">Urgency</Label>
            <Select name="urgency">
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select urgency level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate (Within 1 week)</SelectItem>
                <SelectItem value="urgent">Urgent (Within 2 weeks)</SelectItem>
                <SelectItem value="normal">Normal (Within 1 month)</SelectItem>
                <SelectItem value="flexible">Flexible (No rush)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="location">Delivery Location</Label>
            <Input id="location" name="location" className="mt-1" placeholder="City, State/Country" />
          </div>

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
        </div>
      </div>

      <div>
        <Label htmlFor="message">Additional Requirements/Message</Label>
        <Textarea
          id="message"
          name="message"
          className="mt-1"
          rows={4}
          placeholder="Please provide any additional details about your requirements, specifications, or questions..."
        />
      </div>

      <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Sending Enquiry..." : "Send Enquiry"}
      </Button>
    </form>
  )
}
