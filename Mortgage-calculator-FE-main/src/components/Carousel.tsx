import React, { useEffect, useState } from 'react'

type Props = {
  images: string[]
  autoAdvanceMs?: number
  children?: (image: string, index: number) => React.ReactNode
  height?: string
  className?: string
}

export default function Carousel({
  images,
  autoAdvanceMs = 5000,
  children,
  height,
  className,
}: Props) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), autoAdvanceMs)
    return () => clearInterval(t)
  }, [images.length, autoAdvanceMs])

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)
  const next = () => setIndex((i) => (i + 1) % images.length)

  const hasHeightClass = !!className && /\bh-\d/.test(className)
  const rootHeight = hasHeightClass ? '' : (height ?? 'h-64 sm:h-80')

  return (
    <section className={`relative rounded-lg overflow-hidden ${rootHeight} ${className ?? ''}`}>
      {images.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div
            className="w-full h-full bg-center bg-cover"
            style={{ backgroundImage: `url(${img})` }}
          />
          {children && (
            <div className="absolute inset-0">{children(img, i)}</div>
          )}
        </div>
      ))}

      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 rounded-full p-2 z-20"
        aria-label="previous"
      >
        ‹
      </button>

      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 rounded-full p-2 z-20"
        aria-label="next"
      >
        ›
      </button>

      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/60'}`}
            aria-label={`go-to-${i}`}
          />
        ))}
      </div>
    </section>
  )
}
