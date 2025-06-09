"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ZoomIn, X } from "lucide-react"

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
  const [zoomLevel, setZoomLevel] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)

  // Use the first image as main if no images are provided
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

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.5, 3))
  }

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.5, 1))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel > 1) {
      setIsDragging(true)
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoomLevel > 1) {
      setPosition({
        x: position.x + e.movementX,
        y: position.y + e.movementY,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleReset = () => {
    setZoomLevel(1)
    setPosition({ x: 0, y: 0 })
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div
        className="relative h-96 w-full rounded-lg overflow-hidden cursor-pointer group"
        onClick={() => setIsOpen(true)}
      >
        <Image
          src={displayImages[currentIndex].src || "/placeholder.svg"}
          alt={displayImages[currentIndex].alt}
          fill
          className="object-cover transition-all hover:scale-105"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all flex items-center justify-center">
          <ZoomIn className="text-white opacity-0 hover:opacity-100 h-12 w-12" />
        </div>
        {/* Navigation Arrows for Main Display */}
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

      {/* Thumbnails */}
      <div className="grid grid-cols-5 gap-2">
        {displayImages.map((image, index) => (
          <div
            key={index}
            className={`relative h-20 rounded-lg overflow-hidden cursor-pointer transition-all ${
              index === currentIndex ? "ring-2 ring-green-600" : "opacity-70 hover:opacity-100"
            }`}
            onClick={() => handleThumbnailClick(index)}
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

      {/* Navigation Arrows for Main Display */}
      {/* {displayImages.length > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="absolute top-1/2 left-4 transform -translate-y-1/2 rounded-full bg-white bg-opacity-50 hover:bg-opacity-75 z-10"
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
            className="absolute top-1/2 right-4 transform -translate-y-1/2 rounded-full bg-white bg-opacity-50 hover:bg-opacity-75 z-10"
            onClick={(e) => {
              e.stopPropagation()
              handleNext()
            }}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </>
      )} */}

      {/* Lightbox Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-5xl w-full h-[80vh] p-0 bg-black">
          <div className="relative w-full h-full flex flex-col">
            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 z-50 text-white hover:bg-black hover:bg-opacity-50"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Zoom controls */}
            <div className="absolute top-2 left-2 z-50 flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-black hover:bg-opacity-50"
                onClick={handleZoomIn}
              >
                Zoom In
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-black hover:bg-opacity-50"
                onClick={handleZoomOut}
              >
                Zoom Out
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-black hover:bg-opacity-50"
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>

            {/* Zoomed image container */}
            <div
              className="flex-1 overflow-hidden"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <div
                className="relative w-full h-full"
                style={{
                  transform: `scale(${zoomLevel}) translate(${position.x}px, ${position.y}px)`,
                  transition: isDragging ? "none" : "transform 0.2s",
                  cursor: zoomLevel > 1 ? (isDragging ? "grabbing" : "grab") : "default",
                }}
              >
                <Image
                  src={displayImages[currentIndex].src || "/placeholder.svg"}
                  alt={displayImages[currentIndex].alt}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Navigation in lightbox */}
            {displayImages.length > 1 && (
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {displayImages.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-white" : "bg-white bg-opacity-50"}`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
            )}

            {/* Navigation arrows in lightbox */}
            {displayImages.length > 1 && (
              <>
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
