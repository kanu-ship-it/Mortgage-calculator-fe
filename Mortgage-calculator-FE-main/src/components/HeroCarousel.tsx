import Carousel from './Carousel'

type Slide = {
  title: string
  subtitle?: string
  image: string
}

export default function HeroCarousel({
  slides,
  className,
}: {
  slides: Slide[]
  className?: string
}) {
  const images = slides.map((s) => s.image)

  return (
    <Carousel images={images} className={className}>
      {(_, i) => (
        <div className="absolute inset-0 bg-black/40 flex items-center">
          <div className="container mx-auto px-4 text-white">
            <h3 className="text-2xl sm:text-4xl font-bold">{slides[i].title}</h3>
            {slides[i].subtitle && (
              <p className="mt-1 max-w-xl">{slides[i].subtitle}</p>
            )}
          </div>
        </div>
      )}
    </Carousel>
  )
}
