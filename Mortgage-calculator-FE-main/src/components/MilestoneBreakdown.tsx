interface MilestoneData {
  date: string
  milestone: string
  amountPayable: number
}

interface MilestoneBreakdownProps {
  milestones: MilestoneData[]
  totalAmount: number
}

export default function MilestoneBreakdown({
  milestones,
  totalAmount
}: Readonly<MilestoneBreakdownProps>) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
  }

  const calculateTotalPercentage = () => {
    return milestones.reduce((sum, m) => {
      const percentage = Number.parseFloat(m.milestone)
      return sum + (Number.isNaN(percentage) ? 0 : percentage)
    }, 0)
  }

  return (
    <div className="mt-12 flex flex-col gap-8 w-full justify-center items-center">
      <div className="mb-6 text-center w-196.75">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Milestone Breakdown Table</h2>
        <p className="text-sm text-gray-600">This table outline of milestones details the financing structure to own this property.</p>
      </div>
      <div className="overflow-x-auto w-196.75">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="text-left py-3 px-4 font-semibold">Date</th>
              <th className="text-left py-3 px-4 font-semibold">Milestone</th>
              <th className="text-left py-3 px-4 font-semibold">Amount Payable</th>
            </tr>
          </thead>
          <tbody>
            {milestones.map((milestone) => (
              <tr 
                key={`${milestone.date}-${milestone.milestone}`} 
                className={milestones.indexOf(milestone) % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="py-3 px-4 text-sm text-gray-900">{milestone.date}</td>
                <td className="py-3 px-4 text-sm text-gray-900">{milestone.milestone}</td>
                <td className="py-3 px-4 text-sm text-gray-900">${formatCurrency(milestone.amountPayable)}</td>
              </tr>
            ))}
            <tr className="bg-white border-t border-gray-200">
              <td className="py-3 px-4 text-sm font-semibold text-gray-900"></td>
              <td className="py-3 px-4 text-sm font-semibold text-gray-900">{calculateTotalPercentage()}%</td>
              <td className="py-3 px-4 text-sm font-semibold text-gray-900">Total: ${formatCurrency(totalAmount)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
