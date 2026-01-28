import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProposeMilestoneModal from './modals/ProposeMilestoneModal'
import ConfirmationModal from './modals/ConfirmationModal'
import SuccessModal from './modals/SuccessModal'

function parsePrice(value: string | number) {
  if (typeof value === 'number') return value
  const n = Number(String(value).replaceAll(/[^0-9.-]+/g, ''))
  return Number.isFinite(n) ? n : 0
}

export default function MilestoneTable({ price }: { readonly price: string | number }) {
  const [proposeMilestoneOpen, setProposeMilestoneOpen] = useState(false)
  const [confirmationOpen, setConfirmationOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [confirmationType, setConfirmationType] = useState<'request' | 'proposal'>('request')

  const total = parsePrice(price)
  const rows = [
    { date: 'January 2026', pct: 30 },
    { date: 'July 2026', pct: 14 },
    { date: 'January 2027', pct: 14 },
    { date: 'July 2027', pct: 14 },
    { date: 'January 2028', pct: 14 },
    { date: 'July 2028', pct: 14 },
  ]

  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

  const handleRequestApartment = () => {
    setConfirmationType('request')
    setConfirmationOpen(true)
  }

  const handleProposeMilestone = () => {
    setProposeMilestoneOpen(true)
  }

  const handleProposeMilestoneConfirm = () => {
    setProposeMilestoneOpen(false)
    setConfirmationType('proposal')
    setConfirmationOpen(true)
  }

  const handleConfirmationConfirm = () => {
    setConfirmationOpen(false)
    setSuccessOpen(true)
  }

  const handleSuccessClose = () => {
    setSuccessOpen(false)
  }

  return (
    <section className="mt-10 bg-white rounded-lg p-4 md:p-6 w-full max-w-196.75 mx-auto">
      <h3 className="text-lg md:text-2xl font-bold text-center">Milestone Breakdown Table</h3>
      <p className="text-sm md:text-lg text-gray-600 text-center mt-2">
        This milestone breakdown outlines how the total project cost is structured across key delivery phases.
      </p>

      <div className="mt-6 md:mt-12 overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-[#2B2F38] text-white">
              <th className="text-left px-3 md:px-4 py-2 md:py-3 text-lg md:text-base">Date</th>
              <th className="text-left px-3 md:px-4 py-2 md:py-3 text-lg md:text-base">Milestone</th>
              <th className="text-left px-3 md:px-4 py-2 md:py-3 text-lg md:text-base">Amount Payable</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.date}-${r.pct}`} className="border border-[#F0F1F3]">
                <td className="px-3 md:px-4 py-2 md:py-3 text-xs md:text-lg text-[#2B2F38]">{r.date}</td>
                <td className="px-3 md:px-4 py-2 md:py-3 text-xs md:text-lg text-[#2B2F38]">{r.pct}%</td>
                <td className="px-3 md:px-4 py-2 md:py-3 text-xs md:text-lg text-[#2B2F38]">{fmt.format((r.pct / 100) * total)}</td>
              </tr>
            ))}

            <tr>
              <td className="px-3 md:px-4 py-2 md:py-3" />
              <td className="px-3 md:px-4 py-2 md:py-3 font-semibold text-lg md:text-base text-[#2B2F38]">100%</td>
              <td className="px-3 md:px-4 py-2 md:py-3 font-semibold text-lg md:text-base text-[#2B2F38]">Total: {fmt.format(total)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-12 flex gap-12 w-full">
        <button 
          type="button" 
          onClick={handleRequestApartment}
          className="w-full px-4 py-4 bg-[#A37E2C] text-white rounded hover:opacity-90"
        >
          Request Apartment
        </button>
        <Link 
          to="/calculator"
          className="w-full px-4 py-4 bg-[#073233] text-white rounded hover:opacity-90 flex items-center justify-center"
        >
          Calculate Mortgage
        </Link>
        <button 
          type="button" 
          onClick={handleProposeMilestone}
          className="w-full px-4 py-4 bg-white border border-gray-300 text-gray-700 rounded hover:bg-gray-50"
        >
          Propose Milestone
        </button>
      </div>

      <ProposeMilestoneModal
        isOpen={proposeMilestoneOpen}
        onClose={() => setProposeMilestoneOpen(false)}
        onConfirm={handleProposeMilestoneConfirm}
        apartmentCode="L04-04 (2 Bedroom)"
        totalAmount={fmt.format(total)}
      />

      <ConfirmationModal
        isOpen={confirmationOpen}
        onClose={() => setConfirmationOpen(false)}
        onConfirm={handleConfirmationConfirm}
        type={confirmationType}
      />

      <SuccessModal
        isOpen={successOpen}
        onClose={handleSuccessClose}
      />
    </section>
  )
}
