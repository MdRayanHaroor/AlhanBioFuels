"use client"

import type React from "react"
import { useState, useRef } from "react"
import Image from "next/image"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface ProductImage {
  src: string
  alt: string
}

interface ProductGalleryProps {
  images: ProductImage[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [showZoom, setShowZoom] = useState(false)
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 })
  const [imageSize, setImageSize] = useState({ width: 1, height: 1 })

  const imageRef = useRef<HTMLDivElement>(null)

  const displayImages =
    images.length > 0 ? images : [{ src: "/placeholder.svg?height=400&width=400", alt: productName }]

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayImages.length)
  }

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return

    const { left, top, width, height } = imageRef.current.getBoundingClientRect()
    const x = e.clientX - left
    const y = e.clientY - top

    const focusWidth = 150
    const focusHeight = 200

    let posX = x - focusWidth / 2
    let posY = y - focusHeight / 2

    posX = Math.max(0, Math.min(posX, width - focusWidth))
    posY = Math.max(0, Math.min(posY, height - focusHeight))

    setZoomPosition({ x: posX, y: posY })
    setImageSize({ width, height })
    setShowZoom(true)
  }

  const handleMouseLeave = () => {
    setShowZoom(false)
  }

  // Zoom box config (proportional to focus box for 2x zoom)
  const zoomBoxWidth = 300
  const zoomBoxHeight = 400
  const focusWidth = 190
  const focusHeight = 200
  const zoomScaleX = zoomBoxWidth / focusWidth // 2.0
  const zoomScaleY = zoomBoxHeight / focusHeight // 2.0

  return (
    <div className="space-y-4 relative">
      {/* Main Image */}
      <div
        className="relative h-96 w-full rounded-lg overflow-hidden cursor-crosshair group"
        onClick={() => setIsOpen(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        ref={imageRef}
      >
        <Image
          src={displayImages[currentIndex].src || "/placeholder.svg"}
          alt={displayImages[currentIndex].alt}
          fill
          className="object-cover transition-all hover:scale-105"
        />

        {/* Focus Rectangle */}
        {showZoom && (
          <div
            className="absolute border-2 border-green-600 bg-black bg-opacity-20"
            style={{
              width: `${focusWidth}px`,
              height: `${focusHeight}px`,
              left: `${zoomPosition.x}px`,
              top: `${zoomPosition.y}px`,
              pointerEvents: 'none',
              zIndex: 10,
            }}
          />
        )}

        {/* Arrows */}
        {displayImages.length > 1 && (
          <>
            <Button
              variant="outline"
              size="icon"
              className="absolute top-1/2 left-4 transform -translate-y-1/2 rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 z-10 shadow-lg"
              onClick={(e) => {
                e.stopPropagation()
                handlePrevious()
              }}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute top-1/2 right-4 transform -translate-y-1/2 rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 z-10 shadow-lg"
              onClick={(e) => {
                e.stopPropagation()
                handleNext()
              }}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </>
        )}
      </div>

      {/* Zoomed Preview Box */}
      {showZoom && (
        <div
          className="absolute top-[-2rem] left-[calc(100%+1rem)] rounded-lg overflow-hidden shadow-lg border-2 border-gray-300"
          style={{
            width: `${zoomBoxWidth}px`,
            height: `${zoomBoxHeight}px`,
            backgroundImage: `url(${displayImages[currentIndex].src || "/placeholder.svg"})`,
            backgroundSize: `${imageSize.width * zoomScaleX}px ${imageSize.height * zoomScaleY}px`,
            backgroundPosition: `-${zoomPosition.x * zoomScaleX}px -${zoomPosition.y * zoomScaleY}px`,
            zIndex: 30,
          }}
        />
      )}

      {/* Thumbnails */}
      <div className="grid grid-cols-5 gap-2">
        {displayImages.map((image, index) => (
          <div
            key={index}
            className={`relative h-20 rounded-lg overflow-hidden cursor-pointer transition-all ${
              index === currentIndex ? "ring-2 ring-green-600" : "opacity-70 hover:opacity-100"
            }`}
            onMouseEnter={() => handleThumbnailClick(index)}
          >
            <Image
              src={image.src || "/placeholder.svg"}
              alt={`${image.alt} thumbnail ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-5xl w-full h-[80vh] p-0 bg-black">
          <div className="relative w-full h-full flex flex-col">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 z-50 text-white hover:bg-black hover:bg-opacity-50"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Image */}
            <div className="flex-1 overflow-hidden">
              <div className="relative w-full h-full">
                <Image
                  src={displayImages[currentIndex].src || "/placeholder.svg"}
                  alt={displayImages[currentIndex].alt}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Lightbox Nav */}
            {displayImages.length > 1 && (
              <>
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {displayImages.map((_, index) => (
                    <button
                      key={index}
                      className={`w-3 h-3 rounded-full ${
                        index === currentIndex ? "bg-white" : "bg-white bg-opacity-50"
                      }`}
                      onClick={() => setCurrentIndex(index)}
                    />
                  ))}
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white hover:bg-black hover:bg-opacity-50"
                  onClick={handlePrevious}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white hover:bg-black hover:bg-opacity-50"
                  onClick={handleNext}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
