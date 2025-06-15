"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Leaf, Zap, Shield, Globe, Building2, Sparkles } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

const slides = [
  {
    id: 0,
    title: "ALHAN BIO FUELS",
    subtitle: "Powering Industries, Preserving Nature",
    description: "Leading the sustainable energy revolution with premium bio fuel solutions for a greener tomorrow",
    image: "/images/sliders/welcome-slide.jpeg",
    cta: "Explore Our Products",
    icon: Sparkles,
    category: "Welcome",
    isWelcome: true,
  },
  {
    id: 1,
    title: "Premium Biomass Briquettes",
    subtitle: "Sustainable Energy for Industrial Applications",
    description: "High-quality biomass briquettes in various sizes (6mm, 8mm, 70mm, 90mm) for all your energy needs",
    //image: "/images/sliders/biomass-briquettes-slider.jpeg",
    image: "/images/products/biomass-briquettes-90mm.jpg",
    cta: "Explore Briquettes",
    icon: Leaf,
    category: "Biomass Briquettes",
  },
  {
    id: 2,
    title: "Coconut Shell Charcoal",
    subtitle: "Premium BBQ and Grilling Solutions",
    description: "Long-burning, smokeless coconut shell charcoal briquettes in pillow and hexagonal shapes",
    image: "/images/sliders/coconut-charcoal-slider.jpeg",
    cta: "View Charcoal Products",
    icon: Zap,
    category: "Charcoal Briquettes",
  },
  {
    id: 3,
    title: "Quality Cocopeat Products",
    subtitle: "Premium Growing Medium Solutions",
    description: "High-quality cocopeat blocks in premium, high EC, and low EC variants for all growing needs",
    image: "/images/sliders/cocopeat-slider.jpeg",
    cta: "Discover Cocopeat",
    icon: Shield,
    category: "Cocopeat Products",
  },
  {
    id: 4,
    title: "Premium Coal & Coke Products",
    subtitle: "High-Quality Industrial Fuel Solutions",
    description: "Superior coal and coke products for industrial applications with consistent quality and performance",
    //image: "/images/sliders/coal-products-slider.jpeg",
    image: "/images/products/mine-coal-2.jpeg",
    cta: "Explore Coal Products",
    icon: Zap,
    category: "Coal Products",
  },
  {
    id: 5,
    title: "Global Logistics Services",
    subtitle: "Reliable Worldwide Shipping Solutions",
    description: "Efficient logistics and shipping services to deliver our products anywhere in the world",
    image: "/images/sliders/logistics-1.jpeg",
    cta: "Learn About Logistics",
    icon: Globe,
    category: "Logistics",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (isPaused) return // Don't auto-advance when paused

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000) // Increased to 6 seconds for welcome slide
    return () => clearInterval(timer)
  }, [isPaused])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleCtaClick = (category: string, isWelcome: boolean) => {
    if (isWelcome) {
      // Scroll to products section or navigate to products page
      router.push("/products")
      return
    }

    const element = document.getElementById(category?.toLowerCase().replace(/\s+/g, "-"))
    if (element) {
      // Scroll with offset to show category title properly
      const elementPosition = element.offsetTop
      const offsetPosition = elementPosition - 100 // 100px offset from top

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    } else {
      console.log(`Element with id ${category} not found`)
    }
  }

  return (
    <div
      className="relative h-[600px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {slides.map((slide, index) => {
        const Icon = slide.icon
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
              index === currentSlide ? "translate-x-0" : index < currentSlide ? "-translate-x-full" : "translate-x-full"
            }`}
          >
            <div className="relative h-full">
              {slide.isWelcome ? (
                // Special welcome slide design
                <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
                  <div className="absolute inset-0 bg-black bg-opacity-20" />
                  {/* Animated background elements */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-20 w-32 h-32 bg-green-400 rounded-full opacity-10 animate-pulse"></div>
                    <div className="absolute bottom-32 right-32 w-24 h-24 bg-emerald-300 rounded-full opacity-15 animate-bounce"></div>
                    <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-300 rounded-full opacity-20 animate-ping"></div>
                  </div>
                </div>
              ) : (
                <>
                  <Image
                    src={slide.image || "/placeholder.svg"}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40" />
                </>
              )}

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white max-w-5xl px-4">
                  {slide.isWelcome ? (
                    // Welcome slide content
                    <div className="space-y-8">
                      {/* Logo */}
                      {/*
                      <div className="flex justify-center mb-8">
                        <div className="relative">
                          <Image
                            src="/images/logo/alhan-bio-fuels-logo-white.png"
                            alt="Alhan Bio Fuels Logo"
                            width={200}
                            height={80}
                            className="drop-shadow-2xl"
                          />
                        </div>
                      </div>
                      */}

                      {/* Company Name */}
                      <div className="space-y-4">
                        <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-white via-green-100 to-emerald-200 bg-clip-text text-transparent animate-pulse">
                          {slide.title}
                        </h1>

                        {/* Slogan */}
                        <div className="relative">
                          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-green-200 tracking-wide">
                            {slide.subtitle}
                          </h2>
                          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full"></div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-green-50 leading-relaxed">
                        {slide.description}
                      </p>

                      {/* Features */}
                      <div className="flex justify-center space-x-8 mb-8">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-6 w-6 text-green-300" />
                          <span className="text-green-100">Industrial Solutions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Leaf className="h-6 w-6 text-green-300" />
                          <span className="text-green-100">Eco-Friendly</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe className="h-6 w-6 text-green-300" />
                          <span className="text-green-100">Global Reach</span>
                        </div>
                      </div>

                      {/* CTA Button */}
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-xl px-12 py-4 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
                        onClick={() => handleCtaClick(slide.category, slide.isWelcome)}
                      >
                        <Sparkles className="mr-2 h-5 w-5" />
                        {slide.cta}
                      </Button>
                    </div>
                  ) : (
                    // Regular product slides
                    <>
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                          <Icon className="h-8 w-8" />
                        </div>
                      </div>
                      <h1 className="text-5xl md:text-7xl font-bold mb-4">{slide.title}</h1>
                      <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-green-300">{slide.subtitle}</h2>
                      <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">{slide.description}</p>
                      <Button
                        size="lg"
                        className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3"
                        onClick={() => handleCtaClick(slide.category, slide.isWelcome)}
                      >
                        {slide.cta}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all backdrop-blur-sm"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all backdrop-blur-sm"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125" : "bg-white bg-opacity-50 hover:bg-opacity-75"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
