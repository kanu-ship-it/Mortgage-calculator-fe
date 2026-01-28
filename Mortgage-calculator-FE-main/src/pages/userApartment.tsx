import React from 'react'
import UserMilestoneTable from '../components/UserMilestoneTable'
import ApartmentImageViewer from '../components/modals/ApartmentImageViewer'
import type { ApartmentImage } from '../components/modals/ApartmentImageViewer'

type Apartment = {
  no: string
  view: string
  price: number
  type: string
  status: string
  listed: string
  images?: ApartmentImage[]
}

const apartments: Apartment[] = [
  { 
    no: 'L04-04', 
    view: 'Marina', 
    price: 688414, 
    type: '2 Bedroom', 
    status: 'Purchased', 
    listed: 'Oct 10, 2025',
    images: [
      { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800', floor: '4th Floor', caption: 'Master Bedroom' },
      { url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800', floor: '4th Floor', caption: 'Living Room' },
      { url: 'https://images.unsplash.com/photo-1556912167-f556f1f39faa?w=800', floor: '4th Floor', caption: 'Kitchen' },
      { url: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800', floor: '4th Floor', caption: 'Bathroom' },
    ]
  },
  { 
    no: 'L08-44', 
    view: 'Marina', 
    price: 1220000, 
    type: '3 Bedroom', 
    status: 'Active', 
    listed: 'Sep 03, 2025',
    images: [
      { url: 'https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?w=800', floor: '8th Floor', caption: 'Luxury Living Space' },
      { url: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800', floor: '8th Floor', caption: 'Modern Kitchen' },
    ]
  },
  { 
    no: 'L08-52', 
    view: 'Canal View', 
    price: 720000, 
    type: '2 Bedroom', 
    status: 'Active', 
    listed: 'Aug 01, 2025',
    images: [
      { url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800', floor: '8th Floor', caption: 'Canal View Bedroom' },
      { url: 'https://images.unsplash.com/photo-1556912167-f556f1f39faa?w=800', floor: '8th Floor', caption: 'Dining Area' },
      { url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800', floor: '8th Floor', caption: 'Balcony View' },
    ]
  },
]

const mortgageRows = Array.from({ length: 8 }).map((_, i) => ({
  date: `Jan 2027`,
  principal: 126000,
  interest: 1097.25,
  total: 127097.25,
  recommended: 4500,
  actual: 4500,
  periodic: i % 2 === 0 ? 'Standing order' : '-',
  lump: i % 3 === 0 ? '$4,500' : '-'
}))

export default function UserApartment() {
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const [imageViewerOpen, setImageViewerOpen] = React.useState(false)
  const apt = apartments[selectedIdx]

  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-6 py-8">
        <h1 className="text-lg font-medium mb-4">Apartment</h1>

        <div className="flex gap-3 mb-6">
          {apartments.map((a, idx) => (
            <button
              key={a.no}
              onClick={() => setSelectedIdx(idx)}
              className={`px-3 py-1 rounded-full border ${selectedIdx === idx ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 'bg-white text-gray-700'}`}
            >
              {a.no}
            </button>
          ))}
        </div>

        <section className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-md font-semibold">Apartment details</h3>
            {apt.images && apt.images.length > 0 && (
              <button
                type="button"
                onClick={() => setImageViewerOpen(true)}
                className="text-sm text-[#8b6f47] hover:text-[#6d5838] underline"
              >
                View apartment images
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm text-gray-600">
            <div>
              <div className="text-xs text-gray-400">Apartment code</div>
              <div className="text-gray-800 font-medium">{apt.no}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Apartment view</div>
              <div className="text-gray-800 font-medium">{apt.view}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Price</div>
              <div className="text-gray-800 font-medium">{fmt.format(apt.price)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Apartment type</div>
              <div className="text-gray-800 font-medium">{apt.type}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Apartment status</div>
              <div className="text-gray-800 font-medium">{apt.status}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Date listed</div>
              <div className="text-gray-800 font-medium">{apt.listed}</div>
            </div>
          </div>
        </section>

        <UserMilestoneTable />

        <section className="mt-8 bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="font-semibold mb-4">Mortgage plan</h3>
          <p className="text-center text-sm text-gray-500 mb-6">You have no existing mortgage plan</p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-2 text-left">Payment Date</th>
                  <th className="px-4 py-2 text-left">New Principal</th>
                  <th className="px-4 py-2 text-left">Interest</th>
                  <th className="px-4 py-2 text-left">Principal+Interest</th>
                  <th className="px-4 py-2 text-left">Recommended</th>
                  <th className="px-4 py-2 text-left">Actual</th>
                  <th className="px-4 py-2 text-left">Periodic</th>
                  <th className="px-4 py-2 text-left">Lump</th>
                </tr>
              </thead>
              <tbody>
                {mortgageRows.map((r, i) => (
                  <tr key={`${r.date}-${r.principal}-${i}`} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-2">{r.date}</td>
                    <td className="px-4 py-2">{fmt.format(r.principal)}</td>
                    <td className="px-4 py-2">{r.interest.toFixed(2)}</td>
                    <td className="px-4 py-2">{fmt.format(r.total)}</td>
                    <td className="px-4 py-2">{fmt.format(r.recommended)}</td>
                    <td className="px-4 py-2">{fmt.format(r.actual)}</td>
                    <td className="px-4 py-2">{r.periodic}</td>
                    <td className="px-4 py-2">{r.lump}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Apartment Image Viewer Modal */}
        {apt.images && (
          <ApartmentImageViewer
            open={imageViewerOpen}
            apartmentCode={apt.no}
            apartmentType={apt.type}
            images={apt.images}
            onClose={() => setImageViewerOpen(false)}
          />
        )}
      </main>
    </div>
  )
}
