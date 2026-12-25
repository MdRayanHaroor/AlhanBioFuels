"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navbar } from "@/components/navbar"
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, Factory, Truck, Globe, Users, Building } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { sendContactMessage } from "@/lib/actions"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const formData = new FormData(e.currentTarget)
      const result = await sendContactMessage(formData)

      if (result.success) {
        toast({
          title: "Message Sent Successfully!",
          description: "We'll get back to you within 24 hours.",
          duration: 1000,
        })
        // Reset form
        const form = e.target as HTMLFormElement
        form.reset()
      } else {
        toast({
          title: "Error Sending Message",
          description: result.error || "Please try again later.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Form submission error:", error)
      toast({
        title: "Error Sending Message",
        description: "An unexpected error occurred. Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get in touch with our team for inquiries, quotes, or any questions about our sustainable energy solutions
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Phone className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Phone & WhatsApp</h3>
                <a
                  href="https://wa.me/919445993338"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-700 block"
                >
                  +91 94459 93338
                </a>
                <p className="text-sm text-gray-600 mt-2">24/7 WhatsApp Support</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Landline</h3>
                <a href="tel:+914341202600" className="text-blue-600 hover:text-blue-700 block">
                  +91 4341 202 600
                </a>
                <p className="text-sm text-gray-600 mt-2">Business Hours</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Mail className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <a href="mailto:alhanbiofuels@gmail.com" className="text-purple-600 hover:text-purple-700 block">
                  alhanbiofuels@gmail.com
                </a>
                <p className="text-sm text-gray-600 mt-2">Quick Response Guaranteed</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Clock className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Business Hours</h3>
                <p className="text-sm text-gray-600">
                  Mon-Fri: 9:00 AM - 6:00 PM
                  <br />
                  Sat: 9:00 AM - 4:00 PM
                  <br />
                  Sun: Closed
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Head Office and Factory Locations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-6 w-6 text-blue-600" />
                  Head Office
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-semibold text-gray-800">Alhan Bio Fuels</p>
                  <p className="text-gray-600">
                    14/2A M.R.K Complex,
                    <br />
                    Near Indian Petrol Bunk,
                    <br />
                    Newtown Bypass, Vaniyambadi,
                    <br />
                    Tirupattur District, Tamil Nadu,
                    <br />
                    635 751, India
                  </p>
                  <Button
                    className="w-full mt-4"
                    variant="outline"
                    onClick={() =>
                      window.open(
                        "https://maps.google.com/?q=14/2A M.R.K Complex, Near Indian Petrol Bunk, Newtown Bypass, Vaniyambadi, Tirupattur District, Tamil Nadu, 635 751, India",
                        "_blank",
                      )
                    }
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    View Head Office on Map
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Factory className="h-6 w-6 text-green-600" />
                  Manufacturing Unit
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-semibold text-gray-800">Production Facility</p>
                  <p className="text-gray-600">
                    No.110, 4th Cross Road, SIPCOT Industrial Park,
                    <br />
                    Parandampalli, Pochampalli Taluk,
                    <br />
                    Krishnagiri District, Tamil Nadu,
                    <br />
                    635 206, India
                  </p>
                  <Button
                    className="w-full mt-4"
                    variant="outline"
                    onClick={() =>
                      window.open(
                        "https://maps.google.com/?q=No.110, 4th Cross Road, SIPCOT Industrial Park, Parandampalli, Pochampalli Taluk, Krishnagiri District, Tamil Nadu, 635 206, India",
                        "_blank",
                      )
                    }
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    View Factory on Map
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <MessageSquare className="h-6 w-6 text-green-600" />
                  Send us a Message
                </CardTitle>
                <p className="text-gray-600">Fill out the form below and we'll get back to you as soon as possible</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" name="firstName" required className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" name="lastName" required className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" name="email" type="email" required className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="contactNumber">Contact Number *</Label>
                    <Input
                      id="contactNumber"
                      name="contactNumber"
                      type="tel"
                      pattern="^(\+?\d{1,3}[\s-]?)?\d{10}$"
                      required
                      className="mt-1"
                      placeholder="Enter 10-digit Indian mobile number"
                    />
                  </div>


                  <div>
                    <Label htmlFor="company">Company Name</Label>
                    <Input id="company" name="company" className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Select name="subject" required>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="product-inquiry">Product Inquiry</SelectItem>
                        <SelectItem value="bulk-order">Bulk Order</SelectItem>
                        <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                        <SelectItem value="technical-support">Technical Support</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      className="mt-1"
                      rows={5}
                      placeholder="Please provide details about your inquiry..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Map and Additional Info */}
            <div className="space-y-6">
              {/* Map */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-6 w-6 text-green-600" />
                    Find Our Factory
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative h-64 bg-gray-200 rounded-lg overflow-hidden">
                    <iframe
                      title="Map showing the Alhan Bio Fuels factory"
                      src="https://www.google.com/maps?q=SIPCOT%20Industrial%20Park%2C%20Parandampalli%2C%20Pochampalli%2C%20Krishnagiri%2C%20Tamil%20Nadu%20635206&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                  <div className="mt-4 text-sm text-gray-600">
                    <p className="font-semibold mb-2">Manufacturing Unit Address:</p>
                    <p>
                      No.110, 4th Cross Road, SIPCOT Industrial Park,
                      <br />
                      Parandampalli, Pochampalli Taluk,
                      <br />
                      Krishnagiri District, Tamil Nadu,
                      <br />
                      635 206, India
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact Options */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Contact Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <a
                    href="https://wa.me/919445993338"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <MessageSquare className="h-6 w-6 text-green-600" />
                    <div>
                      <p className="font-semibold">WhatsApp Chat</p>
                      <p className="text-sm text-gray-600">Instant messaging support</p>
                    </div>
                  </a>

                  <a
                    href="tel:+919445993338"
                    className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <Phone className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="font-semibold">Call Directly</p>
                      <p className="text-sm text-gray-600">Speak with our team</p>
                    </div>
                  </a>

                  <a
                    href="tel:+914341202600"
                    className="flex items-center gap-3 p-3 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
                  >
                    <Phone className="h-6 w-6 text-indigo-600" />
                    <div>
                      <p className="font-semibold">Landline</p>
                      <p className="text-sm text-gray-600">Business hours support</p>
                    </div>
                  </a>

                  <a
                    href="mailto:alhanbiofuels@gmail.com"
                    className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    <Mail className="h-6 w-6 text-purple-600" />
                    <div>
                      <p className="font-semibold">Email Us</p>
                      <p className="text-sm text-gray-600">Detailed inquiries</p>
                    </div>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">How We Can Help You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Factory className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Custom Manufacturing</h3>
                <p className="text-gray-600 text-sm">
                  Tailored biomass and charcoal solutions for your specific requirements
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Truck className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Logistics Support</h3>
                <p className="text-gray-600 text-sm">Efficient delivery and supply chain management across India</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Globe className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Export Services</h3>
                <p className="text-gray-600 text-sm">International shipping and export documentation assistance</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Users className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Technical Consultation</h3>
                <p className="text-gray-600 text-sm">Expert advice on product selection and application guidance</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
