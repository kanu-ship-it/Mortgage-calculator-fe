import { useMemo, useState } from 'react'

export default function PropertyGallery({
  images,
  perView = 3,
}: {
  readonly images: string[]
  readonly perView?: number
}) {
  const [page, setPage] = useState(0)
  const pages = useMemo(() => Math.max(1, Math.ceil(images.length / perView)), [images.length, perView])

  const getPageImages = (p: number) => {
    const start = p * perView
    return images.slice(start, start + perView)
  }

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {getPageImages(page).map((img) => (
            <div key={img} className="h-64 bg-cover bg-center rounded" style={{ backgroundImage: `url(${img})` }} />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPage((p) => Math.max(0, p - 1))}
        disabled={page === 0}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow"
        aria-label="Previous page"
      >
        ‹
      </button>

      <button
        type="button"
        onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
        disabled={page === pages - 1}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow"
        aria-label="Next page"
      >
        ›
      </button>

      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: pages }, (_, i) => i).map((pageNum) => (
          <button
            type="button"
            key={`page-${pageNum}`}
            onClick={() => setPage(pageNum)}
            className={`w-2 h-2 rounded-full ${pageNum === page ? 'bg-[#E8D9B5]' : 'bg-gray-300'}`}
            aria-label={`Go to page ${pageNum + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
