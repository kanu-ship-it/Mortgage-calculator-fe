type Props = {
  readonly title: string
  readonly price: string
  readonly image: string
//   description?: string
  readonly floorLabel?: string
}

export default function ItemCard({
  title,
  price,
  image,
//   description,
  floorLabel,
}: Props) {
  return (
    <div>
        <article className="relative bg-white shadow-sm overflow-hidden">
        <div className="relative">
            <img src={image} alt={title} className="h-44 w-full object-cover" />
            {/* floor badge top-right */}
            {floorLabel && (
              <div className="absolute top-3 right-3 bg-[#BAA360] text-xs text-white px-2 py-1 rounded">
                {floorLabel}
              </div>
            )}
        </div>
        </article>
        <div className="p-3">
            <h3 className="font-medium text-sm mt-1">{title}</h3>
            <p className="text-black font-semibold mt-1">{price}</p>
        </div>
    </div>
  )
}
