import { useParams, Link } from 'react-router-dom'
import { propertyItems } from '../data/properties'
import PropertyGallery from '../components/PropertyGallery'
import MilestoneTable from '../components/MilestoneTable'

export default function Property() {
  const { id } = useParams()
  const pid = Number(id)
  const item = propertyItems.find((p) => p.id === pid)

  if (!item) {
    return (
      <div>
        <main className="container mx-auto px-4 py-8">Property not found.</main>
      </div>
    )
  }

  return (
    <div>
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center gap-3 flex flex-col">
            <div className="text-md text-[#A37E2C]"><Link to="/" className="hover:underline text-yellow-500">Apartment</Link> / <span className='text-[#48505E]'> Details</span></div>
            <h1 className="text-3xl font-bold mt-2">{item.title}</h1>
            <div className="text-2xl text-[#000000] mt-2">Price: <span className=" font-semibold">{item.price}</span></div>
            {item.description && <p className="mt-4 text-gray-700 max-w-3xl mx-auto">{item.description}</p>}
          </div>

          <div className="mt-8">
            <PropertyGallery images={item.images ?? [item.image, item.image, item.image]} perView={3} />
          </div>

          <div className="mt-8">
            <MilestoneTable price={item.price} />
          </div>

          <section className="mt-12 space-y-10">
            <div className="bg-white p-4">
              <div className="text-center">
                <h2 className="text-2xl font-bold">Walkthrough Video</h2>
                <p className="text-lg text-gray-600 mt-1">Get a preview of what you are getting with this apartment.</p>
              </div>
              <div className="mt-8 overflow-hidden">
                <img
                  src={item.walkthroughVideoUrl}
                  alt={`Walkthrough preview of ${item.title}`}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="bg-white p-4">
              <div className="text-center">
                <h2 className="text-2xl font-bold">Floor Plan</h2>
                <p className="text-lg text-[#A37E2C] mt-1">Gross Unit Area: 329.20 sqm</p>
              </div>
              <div className="mt-8 overflow-hidden">
                <img
                  src={item.floorPlanImageUrl}
                  alt={`Floor plan of ${item.title}`}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </section>
        </div>
      </main>)
    </div>
  )
}
