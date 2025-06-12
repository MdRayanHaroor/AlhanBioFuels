"use client"

import { useState } from "react"
import Image from "next/image"

interface ImageDebugProps {
  src: string
  alt: string
  className?: string
  fill?: boolean
  width?: number
  height?: number
}

export function ImageDebug({ src, alt, className, fill, width, height }: ImageDebugProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleError = () => {
    setImageError(true)
    console.error(`Failed to load image: ${src}`)
  }

  const handleLoad = () => {
    setImageLoaded(true)
    console.log(`Successfully loaded image: ${src}`)
  }

  if (imageError) {
    return (
      <div className={`bg-gray-200 flex items-center justify-center ${className}`}>
        <div className="text-center p-4">
          <p className="text-sm text-gray-500">Image failed to load:</p>
          <p className="text-xs text-red-500 break-all">{src}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      <Image
        src={src || "/placeholder.svg"}
        alt={alt}
        className={className}
        fill={fill}
        width={width}
        height={height}
        onError={handleError}
        onLoad={handleLoad}
      />
      {!imageLoaded && (
        <div className={`absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center ${className}`}>
          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      )}
    </div>
  )
}
