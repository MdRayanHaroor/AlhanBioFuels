"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Leaf, Zap, Shield, Globe } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

const slides = [
  {
    id: 1,
    title: "Premium Biomass Briquettes",
    subtitle: "Sustainable Energy for Industrial Applications",
    description: "High-quality biomass briquettes in various sizes (6mm, 8mm, 70mm, 90mm) for all your energy needs",
    image: "/images/sliders/biomass-briquettes-slider.jpeg",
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
    image: "/images/sliders/coal-products-slider.jpeg",
    cta: "Explore Coal Products",
    icon: Zap,
    category: "Coal Products",
  },
  {
    id: 5,
    title: "Global Logistics Services",
    subtitle: "Reliable Worldwide Shipping Solutions",
    description: "Efficient logistics and shipping services to deliver our products anywhere in the world",
    image: "/images/sliders/logistics-slider.jpeg",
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
    }, 5000)
    return () => clearInterval(timer)
  }, [isPaused])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleCtaClick = (category: string) => {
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
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide ? "translate-x-0" : index < currentSlide ? "-translate-x-full" : "translate-x-full"
            }`}
          >
            <div className="relative h-full">
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white max-w-4xl px-4">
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
                    onClick={() => handleCtaClick(slide.category)}
                  >
                    {slide.cta}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-white" : "bg-white bg-opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
