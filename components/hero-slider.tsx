"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const SLIDE_DURATION_MS = 6000

// `highlight` is the part of the title shown in green.
// `href` starting with "#" scrolls to that product category on the homepage.
const slides = [
  {
    title: "Powering Industries,",
    highlight: "Preserving Nature",
    description: "Biomass briquettes, charcoal, cocopeat and coal products for industry in India and worldwide.",
    image: "/images/sliders/welcome-slide.webp",
    cta: "View Products",
    href: "/products",
  },
  {
    title: "Premium Biomass",
    highlight: "Briquettes",
    description: "High-quality biomass briquettes in various sizes for industrial applications.",
    image: "/images/products/biomass-briquettes-90mm.jpg",
    cta: "View Briquettes",
    href: "#biomass-briquettes",
  },
  {
    title: "Coconut Shell",
    highlight: "Charcoal",
    description: "Premium BBQ and grilling solutions with long-burning, smokeless charcoal.",
    image: "/images/sliders/coconut-charcoal-slider.jpeg",
    cta: "View Charcoal",
    href: "#charcoal-briquettes",
  },
  {
    title: "Quality Cocopeat",
    highlight: "Products",
    description: "High-quality cocopeat blocks for all agricultural and horticultural needs.",
    image: "/images/products/cocopeat-purpose-4.jpeg",
    cta: "View Cocopeat",
    href: "#cocopeat",
  },
  {
    title: "Premium Coal & Coke",
    highlight: "Products",
    description: "Superior coal and coke products for industrial applications worldwide.",
    image: "/images/products/mine-coal-2.jpeg",
    cta: "View Coal Products",
    href: "#coal-products",
  },
  {
    title: "Global Logistics",
    highlight: "Services",
    description: "Reliable logistics solutions delivering sustainable energy products globally.",
    image: "/images/sliders/logistics-slide.webp",
    cta: "View Export Products",
    href: "/exports",
  },
]

const secondaryButtonClass =
  "h-12 border-white/70 bg-black/20 px-7 text-base text-white hover:bg-white hover:text-gray-900"

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return

    const timer = setTimeout(() => {
      setCurrentSlide((current) => (current + 1) % slides.length)
    }, SLIDE_DURATION_MS)

    return () => clearTimeout(timer)
  }, [currentSlide, isPaused])

  const goTo = (index: number) => setCurrentSlide((index + slides.length) % slides.length)

  const scrollToCategory = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({ top: element.offsetTop - 100, behavior: "smooth" })
    }
  }

  return (
    // 66px is the navbar height, so the navbar and hero together fill exactly one screen.
    <section
      aria-label="Featured products"
      className="relative h-[calc(100svh-66px)] min-h-[440px] max-h-[860px] overflow-hidden bg-gray-900"
      // Pause for a real mouse or keyboard focus only: a tap must not leave the slider stuck.
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {slides.map((slide, index) => {
        const isActive = index === currentSlide
        const Heading = index === 0 ? "h1" : "h2"

        return (
          <div
            key={slide.image}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-[opacity,visibility] duration-700 motion-reduce:transition-none ${
              isActive ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            <Image src={slide.image} alt="" fill className="object-cover" sizes="100vw" priority={index === 0} />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/20" />

            <div className="absolute inset-0 flex items-center pb-16">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl text-white">
                  <Heading className="mb-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                    {slide.title} <span className="text-green-400">{slide.highlight}</span>
                  </Heading>
                  <p className="mb-8 max-w-xl text-lg leading-relaxed text-gray-100 lg:text-xl">{slide.description}</p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild size="lg" className="h-12 bg-green-600 px-7 text-base text-white hover:bg-green-700">
                      <Link href="/enquiry">Get a Quote</Link>
                    </Button>
                    {slide.href.startsWith("#") ? (
                      <Button
                        size="lg"
                        variant="outline"
                        className={secondaryButtonClass}
                        onClick={() => scrollToCategory(slide.href.slice(1))}
                      >
                        {slide.cta}
                      </Button>
                    ) : (
                      <Button asChild size="lg" variant="outline" className={secondaryButtonClass}>
                        <Link href={slide.href}>{slide.cta}</Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* Slide controls: kept on the left so the floating button never covers them */}
      <div className="absolute inset-x-0 bottom-6">
        <div className="container mx-auto flex items-center gap-3 px-4">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => goTo(currentSlide - 1)}
            className="rounded-full border border-white/40 bg-black/30 p-2.5 text-white transition-colors hover:bg-white/20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => goTo(currentSlide + 1)}
            className="rounded-full border border-white/40 bg-black/30 p-2.5 text-white transition-colors hover:bg-white/20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="ml-2 flex items-center">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                aria-label={`Show slide ${index + 1}: ${slide.title} ${slide.highlight}`}
                aria-current={index === currentSlide}
                onClick={() => goTo(index)}
                className="group px-1 py-3"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "w-7 bg-green-400" : "w-2 bg-white/60 group-hover:bg-white"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
