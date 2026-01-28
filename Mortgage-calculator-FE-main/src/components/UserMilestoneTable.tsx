
function fmtCurrency(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

type Row = { date: string; pct: number; amount: number; status: 'Paid' | 'Due' | 'Pending' }

const rows: Row[] = [
  { date: 'January 2026', pct: 30, amount: 206524.2, status: 'Paid' },
  { date: 'July 2026', pct: 14, amount: 96377.96, status: 'Due' },
  { date: 'January 2027', pct: 14, amount: 96377.96, status: 'Pending' },
  { date: 'July 2027', pct: 14, amount: 96377.96, status: 'Pending' },
  { date: 'January 2028', pct: 14, amount: 96377.96, status: 'Pending' },
  { date: 'July 2028', pct: 14, amount: 96377.96, status: 'Pending' },
]

const statusClasses: Record<Row['status'], string> = {
  Paid: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  Due: 'bg-rose-50 text-rose-700 border border-rose-100',
  Pending: 'bg-amber-50 text-amber-700 border border-amber-100',
}

export default function UserMilestoneTable({ className }: { readonly className?: string }) {
  return (
    <section className={`bg-white rounded-2xl p-6 md:p-8 ${className ?? ''}`}>
      <h3 className="text-lg font-semibold mb-4">Milestone table</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-600">
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-left px-4 py-3">Milestone</th>
              <th className="text-left px-4 py-3">Milestone Amount</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.date} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-3 text-gray-800">{r.date}</td>
                <td className="px-4 py-3 text-gray-800">{r.pct.toFixed(2)}%</td>
                <td className="px-4 py-3 text-gray-800">{fmtCurrency(r.amount)}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${statusClasses[r.status]}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
