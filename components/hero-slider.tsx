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
    subtitle: "India's Leading Bio Fuel Solutions Provider",
    description: "Powering Industries with Sustainable Energy Solutions",
    image: "/images/sliders/welcome-slide.webp",
    cta: "Know More",
    icon: Sparkles,
    category: "Welcome",
    isWelcome: true,
  },
  {
    id: 1,
    title: "Premium Biomass Briquettes",
    subtitle: "India's Largest Biomass Briquette Manufacturing Company",
    description: "High-quality biomass briquettes in various sizes for industrial applications",
    image: "/images/products/biomass-briquettes-90mm.jpg",
    cta: "Know More",
    icon: Leaf,
    company: "Alhan Bio Fuels",
    category: "Biomass Briquettes",
  },
  {
    id: 2,
    title: "Coconut Shell Charcoal",
    subtitle: "Leading Coconut Charcoal Manufacturing Company",
    description: "Premium BBQ and grilling solutions with long-burning, smokeless charcoal",
    image: "/images/sliders/coconut-charcoal-slider.jpeg",
    cta: "Know More",
    icon: Zap,
    company: "Alhan Bio Fuels",
    category: "Charcoal Briquettes",
  },
  {
    id: 3,
    title: "Quality Cocopeat Products",
    subtitle: "Premium Growing Medium Solutions Provider",
    description: "High-quality cocopeat blocks for all agricultural and horticultural needs",
    image: "/images/sliders/cocopeat-slider.jpeg",
    cta: "Know More",
    icon: Shield,
    company: "Alhan Bio Fuels",
    category: "Cocopeat Products",
  },
  {
    id: 4,
    title: "Premium Coal & Coke Products",
    subtitle: "High-Quality Industrial Fuel Solutions Company",
    description: "Superior coal and coke products for industrial applications worldwide",
    image: "/images/products/mine-coal-2.jpeg",
    cta: "Know More",
    icon: Zap,
    company: "Alhan Bio Fuels",
    category: "Coal Products",
  },
  {
    id: 5,
    title: "Global Logistics Services",
    subtitle: "Worldwide Shipping and Distribution Network",
    description: "Reliable logistics solutions delivering sustainable energy products globally",
    image: "/images/sliders/logistics-slide.webp",
    cta: "Know More",
    icon: Globe,
    company: "Alhan Bio Fuels",
    category: "Logistics",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const router = useRouter()

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((current) => (current + 1) % slides.length)
          return 0
        }
        return prev + (100 / 360) // 360 frames over 6 seconds (60fps * 6)
      })
    }, 1000 / 60) // 60 FPS

    return () => clearInterval(interval)
  }, [isPaused])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setProgress(0)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setProgress(0)
  }

  const handleCtaClick = (category: string, isWelcome: boolean) => {
    if (isWelcome) {
      router.push("/products")
      return
    }

    const element = document.getElementById(category?.toLowerCase().replace(/\s+/g, "-"))
    if (element) {
      const elementPosition = element.offsetTop
      const offsetPosition = elementPosition - 100

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    } else {
      console.log(`Element with id ${category} not found`)
    }
  }

  const handleThumbnailClick = (slideIndex: number) => {
    setCurrentSlide(slideIndex)
    setProgress(0)
  }

  return (
    <div
      className="relative h-[630px] overflow-hidden pt-[80px] lg:pt-[96px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {slides.map((slide, index) => {
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${
              index === currentSlide ? "translate-x-0" : index < currentSlide ? "-translate-x-full" : "translate-x-full"
            }`}
          >
            <div className="relative h-full">
              {/* Background Image */}
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={nextSlide.title}
                fill
                className="object-cover w-full h-full"
                sizes="100vw"
                priority={index === 0}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
              
              {/* Thumbnail Grid - Bottom Right Horizontal */}
              <div className="absolute bottom-24 right-8 hidden lg:flex space-x-3">
                {Array.from({ length: 3 }, (_, i) => {
                  const nextSlideIndex = (currentSlide + i + 1) % slides.length;
                  const nextSlide = slides[nextSlideIndex];
                  return (
                    <div
                      key={`${nextSlide.id}-${currentSlide}`}
                      className="w-32 h-20 relative overflow-hidden cursor-pointer transition-all duration-500 opacity-80 hover:opacity-100 hover:scale-105 border-2 border-white/20 rounded-lg"
                      onClick={() => handleThumbnailClick(nextSlideIndex)}
                    >
                      <Image
                        src={nextSlide.image || "/placeholder.svg"}  // ✅ CORRECT
                        alt={nextSlide.title}
                        fill
                        sizes="100vw"
                        className="object-cover w-full h-full"
                      />
                      <div className="absolute inset-0 bg-black/20 rounded-md" />
                    </div>
                  );
                })}
              </div>


              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-8 lg:px-16">
                  <div className="max-w-4xl">
                    {slide.isWelcome ? (
                      <div className="text-white">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
                          {slide.title.split(' ').map((word, i) => (
                            <span key={i} className={i === slide.title.split(' ').length - 1 ? 'text-green-500' : ''}>
                              {word}{' '}
                            </span>
                          ))}
                        </h1>
                        <h2 className="text-2xl lg:text-2xl font-light mb-8 text-gray-200">
                          {slide.subtitle}
                        </h2>
                        <p className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 leading-snug text-white">
  Powering Industries, <span className="text-green-500">Preserving Nature</span>
</p>
<p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 max-w-xl sm:max-w-2xl leading-relaxed text-gray-200">
  Leading the sustainable energy revolution with premium bio fuel solutions for a greener tomorrow
</p>

<div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-6 sm:mb-10 text-white text-sm sm:text-base lg:text-lg">
  <div className="flex items-center gap-2">
    <Building2 className="w-5 h-5 text-green-400" /> Industrial Solutions
  </div>
  <div className="flex items-center gap-2">
    <Leaf className="w-5 h-5 text-green-400" /> Eco-Friendly
  </div>
  <div className="flex items-center gap-2">
    <Globe className="w-5 h-5 text-green-400" /> Global Reach
  </div>
</div>

                        <Button
                          size="lg"
                          className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black text-lg px-10 py-6 transition-all duration-300"
                          onClick={() => handleCtaClick(slide.category, slide.isWelcome)}
                        >
                          {slide.cta}
                        </Button>
                      </div>
                    ) : (
                      <div className="text-white">
                        <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                          {slide.title.split(' ').slice(0, -1).join(' ')}{' '}
                          <span className="text-green-500">
                            {slide.title.split(' ').slice(-1)}
                          </span>
                        </h1>
                        <h2 className="text-xl lg:text-3xl font-light mb-6 text-gray-200 max-w-3xl">
                          {slide.subtitle}
                        </h2>
                        {slide.company && (
                          <p className="text-lg lg:text-xl mb-8 text-gray-500 font-light">
                            {slide.company}
                          </p>
                        )}
                        <p className="text-lg lg:text-xl mb-10 max-w-2xl leading-relaxed text-gray-300">
                          {slide.description}
                        </p>
                        <Button
                          size="lg"
                          className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black text-lg px-10 py-6 transition-all duration-300"
                          onClick={() => handleCtaClick(slide.category, slide.isWelcome)}
                        >
                          {slide.cta}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* Desktop: Progress Bar and Navigation Arrows - Bottom Right */}
      <div className="absolute bottom-8 hidden lg:flex items-center space-x-4" style={{ right: '6rem' }}>
        {/* Progress Bar - Left side */}
        <div className="w-32 h-1 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-green-500 transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Navigation Arrows - Right side */}
        <div className="flex space-x-2">
          <button
            onClick={prevSlide}
            className="bg-black/10 hover:bg-white/20 text-white p-3 rounded-full transition-all backdrop-blur-sm border border-white/20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={nextSlide}
            className="bg-black/10 hover:bg-white/20 text-white p-3 rounded-full transition-all backdrop-blur-sm border border-white/20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile: Navigation Arrows - Bottom Right (where progress bar was) */}
      <div className="absolute bottom-16 right-4 flex space-x-2 lg:hidden">
        <button
          onClick={prevSlide}
          className="bg-black/10 hover:bg-white/20 text-white p-3 rounded-full transition-all backdrop-blur-sm border border-white/20"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={nextSlide}
          className="bg-black/10 hover:bg-white/20 text-white p-3 rounded-full transition-all backdrop-blur-sm border border-white/20"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? "bg-green-500 scale-125" 
                : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
