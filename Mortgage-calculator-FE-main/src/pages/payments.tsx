// Navbar is provided by PublicLayout in App.tsx

type PaymentStatus = 'Successful' | 'Pending' | 'Failed'

type Transaction = {
	date: string
	id: string
	type: 'Inflow' | 'Outflow'
	status: PaymentStatus
}

const stats = [
	{ label: 'Total transactions', value: 4 },
	{ label: 'Completed transactions', value: 3 },
	{ label: 'Pending transaction', value: 1 }
]

const transactions: Transaction[] = [
	{ date: 'January 12, 2026', id: '12210002-2w23ds', type: 'Inflow', status: 'Successful' },
	{ date: 'January 01, 2026', id: '12210002-2w23ds', type: 'Inflow', status: 'Successful' },
	{ date: 'December 29, 2025', id: '12210002-2w23ds', type: 'Outflow', status: 'Successful' },
	{ date: 'December 10, 2025', id: '12210002-2w23ds', type: 'Outflow', status: 'Successful' },
	{ date: 'November 07, 2025', id: '12210002-2w23ds', type: 'Outflow', status: 'Pending' },
	{ date: 'October 13, 2025', id: '12210002-2w23ds', type: 'Outflow', status: 'Successful' }
]

const statusStyles: Record<PaymentStatus, string> = {
	Successful: 'text-emerald-700 bg-emerald-50 border border-emerald-200',
	Pending: 'text-amber-700 bg-amber-50 border border-amber-200',
	Failed: 'text-rose-700 bg-rose-50 border border-rose-200'
}

export default function PaymentsPage() {
	return (
		<div className="min-h-screen bg-white">

			<div className=" border-slate-200 bg-white">
				<div className="container mx-auto px-4 py-8">
					

					{/* Stat cards */}
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
						{stats.map((stat) => (
							<div key={stat.label} className="rounded-xl border border-slate-200 bg-white shadow-sm px-5 py-4">
								<p className="text-sm text-slate-500 mb-2">{stat.label}</p>
								<p className="text-3xl font-semibold text-slate-900">{stat.value}</p>
							</div>
						))}
					</div>

					{/* Transaction history */}
					<div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
						<div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
							<h2 className="text-sm font-semibold text-slate-800">Transaction history</h2>
						</div>
						<div className="overflow-x-auto">
							<table className="w-full text-sm">
								<thead className="bg-slate-100 text-slate-600">
									<tr>
										<th className="text-left font-semibold px-6 py-3">Date</th>
										<th className="text-left font-semibold px-6 py-3">Transaction ID</th>
										<th className="text-left font-semibold px-6 py-3">Payment Type</th>
										<th className="text-left font-semibold px-6 py-3">Status</th>
										<th className="text-left font-semibold px-6 py-3">Receipt</th>
									</tr>
								</thead>
								<tbody>
									{transactions.map((tx, idx) => (
										<tr key={`${tx.id}-${idx}`} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
											<td className="px-6 py-3 text-slate-800">{tx.date}</td>
											<td className="px-6 py-3 text-slate-800">{tx.id}</td>
											<td className="px-6 py-3 text-slate-800">{tx.type}</td>
											<td className="px-6 py-3">
												<span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[tx.status]}`}>
													{tx.status}
												</span>
											</td>
											<td className="px-6 py-3 text-slate-800">
												<button
													type="button"
													className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900"
												>
													<span className="text-lg" aria-hidden>↓</span>
													<span className="text-sm font-medium">Download receipt</span>
												</button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>

						{/* Pagination */}
						<div className="flex items-center justify-between px-6 py-4 bg-white border-t border-slate-200 text-sm text-slate-600">
							<div className="flex items-center gap-2">
								<button className="flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-200 text-slate-500" disabled>
									<span aria-hidden>←</span> Previous
								</button>
							</div>
							<div className="flex items-center gap-2">
								{[1, 2, 3, '…', 8, 9, 10].map((item, idx) => (
									<button
										key={`${item}-${idx}`}
										className={`min-w-8 h-8 px-2 rounded-md border text-sm ${item === 1 ? 'border-slate-900 text-slate-900' : 'border-slate-200 text-slate-600'}`}
										disabled={item === '…'}
									>
										{item}
									</button>
								))}
							</div>
							<div className="flex items-center gap-2">
								<span className="text-slate-500">Next</span>
								<button className="flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-200 text-slate-600">
									<span aria-hidden>→</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
 