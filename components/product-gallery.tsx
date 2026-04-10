"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Heart, Share2, Flag } from "lucide-react"
import { Button } from "@/components/ui/button"

const images = [
  "/ps5-main.jpg",
  "/ps5-controller.jpg",
  "/ps5-box.jpg",
]

export function ProductGallery() {
  const [currentImage, setCurrentImage] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Main Image */}
      <div className="relative aspect-[4/3] bg-muted">
        <Image
          src={images[currentImage]}
          alt={`PlayStation 5 - Imagem ${currentImage + 1}`}
          fill
          className="object-cover"
        />
        
        {/* Navigation Arrows */}
        <button
          onClick={prevImage}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/90 rounded-full flex items-center justify-center shadow-lg hover:bg-card transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/90 rounded-full flex items-center justify-center shadow-lg hover:bg-card transition-colors"
        >
          <ChevronRight size={24} />
        </button>

        {/* Actions */}
        <div className="absolute top-3 right-3 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFavorite(!isFavorite)}
            className="bg-card/90 hover:bg-card shadow-lg"
          >
            <Heart
              size={20}
              className={isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"}
            />
          </Button>
          <Button variant="ghost" size="icon" className="bg-card/90 hover:bg-card shadow-lg">
            <Share2 size={20} className="text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="bg-card/90 hover:bg-card shadow-lg">
            <Flag size={20} className="text-muted-foreground" />
          </Button>
        </div>

        {/* Image Counter */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-foreground/70 text-white text-sm px-3 py-1 rounded-full">
          {currentImage + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 p-3 overflow-x-auto">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`relative w-20 h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
              currentImage === index ? "border-primary" : "border-transparent"
            }`}
          >
            <Image
              src={img}
              alt={`Thumbnail ${index + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
