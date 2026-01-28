import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export type ApartmentImage = {
  url: string
  floor?: string
  caption?: string
}

export type ApartmentImageViewerProps = {
  open: boolean
  apartmentCode: string
  apartmentType: string
  images: ApartmentImage[]
  onClose: () => void
}

const ApartmentImageViewer: React.FC<ApartmentImageViewerProps> = ({
  open,
  apartmentCode,
  apartmentType,
  images,
  onClose
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  if (!open || images.length === 0) return null

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const currentImage = images[currentIndex]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Apartment images</h2>
            <p className="text-sm text-gray-500 mt-1">
              Proposed images for {apartmentCode} ({apartmentType}) apartment
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Image Display */}
        <div className="relative px-6 pb-6">
          <div className="relative bg-gray-100 rounded-xl overflow-hidden aspect-video">
            {/* Floor Badge */}
            {currentImage.floor && (
              <div className="absolute top-4 right-4 bg-[#d4af37] text-white px-3 py-1 rounded text-sm font-medium z-10">
                {currentImage.floor}
              </div>
            )}

            {/* Image */}
            <img
              src={currentImage.url}
              alt={currentImage.caption || `Apartment ${apartmentCode} - Image ${currentIndex + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition"
                >
                  <ChevronRight className="w-6 h-6 text-gray-700" />
                </button>
              </>
            )}
          </div>

          {/* Navigation Dots */}
          {images.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {images.map((img, index) => (
                <button
                  key={`${img.url}-${index}`}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to image ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? 'w-8 bg-[#8b6f47]' : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Caption */}
          {currentImage.caption && (
            <p className="text-center text-sm text-gray-600 mt-3">{currentImage.caption}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ApartmentImageViewer
