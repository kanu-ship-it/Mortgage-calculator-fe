import { useState } from 'react'
import { X } from 'lucide-react'

interface MilestoneRow {
  date: string
  milestone: string
  amount: string
}

interface ProposeMilestoneModalProps {
  readonly isOpen: boolean
  readonly onClose: () => void
  readonly onConfirm: () => void
  readonly apartmentCode: string
  readonly totalAmount: string
}

export default function ProposeMilestoneModal({
  isOpen,
  onClose,
  onConfirm,
  apartmentCode,
  totalAmount
}: ProposeMilestoneModalProps) {
  const [milestones, setMilestones] = useState<MilestoneRow[]>([
    { date: 'January 2026', milestone: '30', amount: '$206,524.20' },
    { date: 'July 2026', milestone: '14', amount: '$96,377.96' },
    { date: 'January 2027', milestone: '14', amount: '$96,377.96' },
    { date: 'July 2027', milestone: '14', amount: '$96,377.96' },
    { date: 'January 2028', milestone: '14', amount: '$96,377.96' },
    { date: 'July 2028', milestone: '14', amount: '$96,377.96' }
  ])

  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleMilestoneChange = (index: number, value: string) => {
    const newMilestones = [...milestones]
    newMilestones[index].milestone = value
    setMilestones(newMilestones)

    // Validate first milestone
    const firstMilestone = Number.parseFloat(newMilestones[0].milestone)
    if (firstMilestone < 20) {
      setError('First milestone percentage (%) cannot be lower than 20%')
    } else {
      setError('')
    }
  }

  const calculateTotal = () => {
    return milestones.reduce((sum, m) => sum + (Number.parseFloat(m.milestone) || 0), 0)
  }

  return (
    <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold">Propose milestone</h2>
            <p className="text-sm text-gray-600 mt-1">
              Propose a new milestone payment percentage for {apartmentCode} ({totalAmount}) apartment.
            </p>
          </div>
          <button 
            type="button"
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <table className="w-full">
            <thead>
              <tr className="bg-[#2B2F38] text-white">
                <th className="text-left px-4 py-3 text-sm">Date</th>
                <th className="text-left px-4 py-3 text-sm">Milestone</th>
                <th className="text-left px-4 py-3 text-sm">Amount Payable</th>
              </tr>
            </thead>
            <tbody>
              {milestones.map((row, index) => (
                <tr key={`${row.date}-${row.milestone}`} className="border-b">
                  <td className="px-4 py-3 text-sm">{row.date}</td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      value={row.milestone}
                      onChange={(e) => handleMilestoneChange(index, e.target.value)}
                      placeholder="Milestone %"
                      className="w-20 border border-gray-300 rounded px-2 py-1 text-sm"
                    />
                    %
                  </td>
                  <td className="px-4 py-3 text-sm">{row.amount}</td>
                </tr>
              ))}
              <tr className="font-semibold">
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3 text-sm">{calculateTotal()}%</td>
                <td className="px-4 py-3 text-sm">Total: {totalAmount}</td>
              </tr>
            </tbody>
          </table>

          {error && (
            <p className="text-orange-600 text-sm mt-4">
              Note: {error}
            </p>
          )}

          <div className="flex gap-4 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={!!error || calculateTotal() !== 100}
              className="flex-1 px-6 py-2 bg-[#A37E2C] text-white rounded hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send proposal
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
