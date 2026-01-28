import React from 'react'

function SummaryStat({ number, label, color = 'text-gray-700' }: { readonly number: React.ReactNode; readonly label: string; readonly color?: string }) {
  return (
    <div className="flex flex-col items-center justify-center bg-white rounded-lg p-6 shadow-sm ">
      <div className={`text-2xl font-bold ${color}`}>{number}</div>
      <div className="text-xs text-gray-500 uppercase mt-2 text-center">{label}</div>
    </div>
  )
}

export default function Dashboard() {
  //   const price = 45320000

  return (
    <div className="min-h-screen bg-gray-50">

      <main className="container mx-auto px-6 py-10">
          <header className="mb-6 flex items-center justify-between">

            
          </header>
        {/* Outer dashboard card: width 1180px, height 970px (lg), top 28px (mt-7), radius 16px, 1px border */}
        <div className="mx-auto mt-7 w-full max-w-295 rounded-2xl border border-gray-200 bg-white shadow p-6 lg:h-242.5 overflow-auto">


          <section>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SummaryStat number={<span className="text-[#B59856]">02</span>} label="Total number of apartments" />
              <SummaryStat number={<span className="text-[#003333]">$1,320,000</span>} label="Apartment price" />

              <SummaryStat number={<span className="text-[#FF0000]">06</span>} label="Total number of unpaid milestones" />
              <SummaryStat number={<span className="text-[#FF0000]">$800,000</span>} label="Outstanding balance" />

              <SummaryStat number={<span className="text-[#00AB28]">06</span>} label="Total number of paid milestones" />
              <SummaryStat number={<span className="text-[#A37E2C]">---</span>} label="Mortgage amount" />
            </div>
          </section>

          <section className="mt-8">
            <div className="bg-[#FCFCFD] border-[#F2F4F7] rounded-xl p-6 shadow w-full">
              <h3 className="font-semibold mb-4">Apartment</h3>
              <div className="overflow-x-auto">
                <table className="w-full table-auto border rounded-t-xl overflow-hidden">
                  <thead>
                    <tr className="text-left text-sm text-[#101828] bg-[#F2F4F7] border-[#EAECF0] rounded-t-xl">
                      <th className="py-3 px-4 first:rounded-tl-lg">Apartment No</th>
                      <th className="py-3 px-4">View</th>
                      <th className="py-3 px-4">Apartment Price</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 last:rounded-tr-xl">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { no: 'L08-41', view: 'Ocean View', price: 696000, status: 'Paid' },
                      { no: 'L08-44', view: 'Canal View', price: 1220000, status: 'Booked' },
                      { no: 'L08-52', view: 'Canal View', price: 720000, status: 'Active' },
                    ].map((r) => {
                      let statusColor = '#B19000'
                      if (r.status === 'Paid') statusColor = '#008000'
                      else if (r.status === 'Booked') statusColor = '#DE3336'
                      
                      return (
                      <tr key={r.no} className="text-sm text-[#101828] bg-[#FFFFFF] border-[#F9FAFB] hover:bg-gray-50">
                        <td className="py-3 px-4">{r.no}</td>
                        <td className="py-3 px-4">{r.view}</td>
                        <td className="py-3 px-4">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(r.price)}</td>
                        <td className="py-3 px-4">
                          <span className="flex items-center justify-center w-20 h-7 rounded-2xl px-1.5 gap-1 text-xs text-white" style={{ backgroundColor: statusColor }}>
                              {r.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-[#101828] underline">Offer Letter</td>
                      </tr>
                    )})}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

        </div>
      </main>

    </div>
  )
}
