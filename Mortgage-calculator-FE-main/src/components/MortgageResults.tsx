import { useState, useEffect } from 'react'

type ResultsTab = 'loan-estimate' | 'amortisation' | 'simulator' | 'repayment-schedule'

interface AmortizationRow {
  paymentDate: string
  newPrincipal: number
  interest: number
  principalPlusInterest: number
  recommended: number
  actual: string
  periodic: string
  lumpSum: string
  balanceCarryForward: number
}

interface YearlyBreakdown {
  year: number
  milestoneDrawdown: number
  newPrincipal: number
  interest: number
  principalPlusInterest: number
  recommended: number
}

interface MortgageResultsProps {
  loanAmount: number
  interestRate: number
  duration: number
  startDate: string
  apartmentPrice: number
  upfront: number
}

export default function MortgageResults({
  loanAmount,
  interestRate,
  duration,
  startDate,
  apartmentPrice,
  upfront
}: Readonly<MortgageResultsProps>) {
  const [activeTab, setActiveTab] = useState<ResultsTab>('loan-estimate')
  const [selectedYear, setSelectedYear] = useState<number | null>(null)

  // Scroll to mortgage results tab headings when tab changes
  useEffect(() => {
    const mortgageResultsElement = document.getElementById('mortgage-results')
    if (mortgageResultsElement) {
      mortgageResultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [activeTab])

  // Calculate monthly payment and schedule
  const monthlyRate = interestRate / 100 / 12
  const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, duration)) / 
                         (Math.pow(1 + monthlyRate, duration) - 1)
  
  const totalPayment = monthlyPayment * duration
  const totalInterest = totalPayment - loanAmount
  const milestoneDrawdown = loanAmount - upfront

  // Generate amortization schedule
  const generateSchedule = (): AmortizationRow[] => {
    const schedule: AmortizationRow[] = []
    let balance = loanAmount
    const start = new Date(startDate)

    for (let i = 0; i < duration; i++) {
      const interest = balance * monthlyRate
      const principal = monthlyPayment - interest
      balance -= principal

      const paymentDate = new Date(start)
      paymentDate.setMonth(start.getMonth() + i + 1)

      schedule.push({
        paymentDate: paymentDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        newPrincipal: principal,
        interest: interest,
        principalPlusInterest: monthlyPayment,
        recommended: monthlyPayment,
        actual: '----',
        periodic: '----',
        lumpSum: '----',
        balanceCarryForward: Math.max(0, balance)
      })
    }

    return schedule
  }

  // Generate yearly breakdown
  const generateYearlyBreakdown = (): YearlyBreakdown[] => {
    const schedule = generateSchedule()
    const years: YearlyBreakdown[] = []
    const startYear = new Date(startDate).getFullYear()

    // Group by year
    const yearMap = new Map<number, AmortizationRow[]>()
    schedule.forEach((row, index) => {
      const year = Math.floor(index / 12) + startYear
      if (!yearMap.has(year)) {
        yearMap.set(year, [])
      }
      yearMap.get(year)?.push(row)
    })

    yearMap.forEach((rows, year) => {
      const yearData: YearlyBreakdown = {
        year,
        milestoneDrawdown: rows[0].balanceCarryForward > 0 ? loanAmount : 0,
        newPrincipal: rows.reduce((sum, r) => sum + r.newPrincipal, 0),
        interest: rows.reduce((sum, r) => sum + r.interest, 0),
        principalPlusInterest: rows.reduce((sum, r) => sum + r.principalPlusInterest, 0),
        recommended: rows.reduce((sum, r) => sum + r.recommended, 0)
      }
      years.push(yearData)
    })

    return years
  }

  const schedule = generateSchedule()
  const yearlyBreakdown = generateYearlyBreakdown()

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
  }

  // Calculate percentages for donut chart
  const totalEquityPercent = (upfront / apartmentPrice) * 100
  const totalPrincipalPercent = (loanAmount / totalPayment) * 100
  const totalInterestPercent = (totalInterest / totalPayment) * 100
  
  // Maximum monthly payment (can be adjusted)
  const maximumMonthlyPayment = monthlyPayment * 1.5

  return (
    <div className="mt-12 border border-[#E5E5E5] rounded-4xl p-8 bg-white" id="mortgage-results">
      {/* Tabs */}
      <div className="flex gap-6 mb-8 border-3 border-[#F2F4F7] py-4 px-6 rounded-full w-max">
        <button
          onClick={() => setActiveTab('loan-estimate')}
         className={`pb-3 px-2 py-2 font-semibold ${
                activeTab === 'loan-estimate'
                  ? 'text-[#B28800] bg-[#FFF9E8]   rounded-full items-center font-bold'
                  : 'text-gray-600'
              }`}
        >
          Loan Estimate
        </button>
        <button
          onClick={() => setActiveTab('amortisation')}
           className={`pb-3 px-2 py-2 font-semibold ${
                activeTab === 'amortisation'
                  ? 'text-[#B28800] bg-[#FFF9E8]   rounded-full items-center font-bold'
                  : 'text-gray-600'
              }`}
        >
          Amortisation Schedule
        </button>
        <button
          onClick={() => setActiveTab('simulator')}
           className={`pb-3 px-2 py-2 font-semibold ${
                activeTab === 'simulator'
                  ? 'text-[#B28800] bg-[#FFF9E8]   rounded-full items-center font-bold'
                  : 'text-gray-600'
              }`}
        >
          Mortgage Simulator
        </button>
        <button
          onClick={() => setActiveTab('repayment-schedule')}
           className={`pb-3 px-2 py-2 font-semibold ${
                activeTab === 'repayment-schedule'
                  ? 'text-[#B28800] bg-[#FFF9E8]   rounded-full items-center font-bold'
                  : 'text-gray-600'
              }`}
        >
          Repayment Schedule
        </button>
      </div>

      {/* Loan Estimate Tab */}
      {activeTab === 'loan-estimate' && (
        <div className="bg-white rounded-lg p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Financing Chart */}
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Financing Chart</h3>
                <p className="text-sm text-gray-600">This chart shows a blend of financing options</p>
              </div>

              {/* Donut Chart */}
              <div className="flex flex-col items-start">
                <div className="relative w-56 h-56 mb-6">
                  <svg viewBox="0 0 100 100" className="transform -rotate-90">
                    {/* Total Equity - Dark Teal */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#073633"
                      strokeWidth="20"
                      strokeDasharray={`${totalEquityPercent * 2.513} ${251.3 - totalEquityPercent * 2.513}`}
                      strokeDashoffset="0"
                    />
                    {/* Total Principal - Pink */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#FF6B9D"
                      strokeWidth="20"
                      strokeDasharray={`${totalPrincipalPercent * 2.513} ${251.3 - totalPrincipalPercent * 2.513}`}
                      strokeDashoffset={`-${totalEquityPercent * 2.513}`}
                    />
                    {/* Total Interest - Orange */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="20"
                      strokeDasharray={`${totalInterestPercent * 2.513} ${251.3 - totalInterestPercent * 2.513}`}
                      strokeDashoffset={`-${(totalEquityPercent + totalPrincipalPercent) * 2.513}`}
                    />
                    {/* White center */}
                    <circle cx="50" cy="50" r="30" fill="white" />
                  </svg>
                  {/* Center percentage labels */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xs text-gray-600">{totalEquityPercent.toFixed(0)}%</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#073633]"></div>
                    <span className="text-sm text-gray-700">Total Equity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#FF6B9D]"></div>
                    <span className="text-sm text-gray-700">Total Principal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#F59E0B]"></div>
                    <span className="text-sm text-gray-700">Total Interest</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Minimum Recommended & Financial Metrics */}
            <div>
              <div className="mb-8">
                <p className="text-sm font-medium text-gray-700 mb-2">Minimum Recommended</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-5xl font-bold text-[#B28800]">
                    ${formatCurrency(monthlyPayment)}
                  </p>
                  <span className="text-gray-500 text-lg">/month</span>
                </div>
              </div>

              {/* Financial Metrics Grid */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">Maximum Monthly Payment</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${formatCurrency(maximumMonthlyPayment)}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">Milestone Drawdown</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${formatCurrency(milestoneDrawdown)}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">New Principal</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${formatCurrency(loanAmount)}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">Interest</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${formatCurrency(totalInterest)}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">Principal + Interest</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${formatCurrency(totalPayment)}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">Balance c/f to next Month</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${formatCurrency(schedule[0].balanceCarryForward)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Amortisation Schedule Tab */}
      {activeTab === 'amortisation' && (
        <div className="bg-white rounded-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-semibold">Loan Estimate</h3>
            <button className="px-6 py-2 border border-gray-300 rounded-full hover:bg-gray-50 flex items-center gap-2 underline">
              Download
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-[#FCFCFD]">
              <thead>
                <tr className=" bg-[#F2F4F7] rounded-xl">
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Payment Date</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Milestone Drawdown yearly</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">New Principal</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Interest</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Principal+Interest</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Recommended</th>
                </tr>
              </thead>
              <tbody>
                {yearlyBreakdown.slice(0, 10).map((row) => (
                  <tr 
                    key={row.year} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => {
                      setSelectedYear(row.year)
                      setActiveTab('repayment-schedule')
                    }}
                  >
                    <td className="py-3 px-4 text-lg font-semibold text-[#073633]">{row.year}</td>
                    <td className="py-3 px-4 text-lg">${formatCurrency(row.milestoneDrawdown)}</td>
                    <td className="py-3 px-4 text-lg">${formatCurrency(row.newPrincipal)}</td>
                    <td className="py-3 px-4 text-lg">{formatCurrency(row.interest)}</td>
                    <td className="py-3 px-4 text-lg">${formatCurrency(row.principalPlusInterest)}</td>
                    <td className="py-3 px-4 text-lg">${formatCurrency(row.recommended)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Mortgage Simulator Tab */}
      {activeTab === 'simulator' && (
        <div className="bg-white rounded-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-semibold">Mortgage Calculator Simulation</h3>
            <div className="flex gap-2">
              <button className="px-6 py-2 border border-gray-300 rounded-full hover:bg-gray-50 flex items-center gap-2 underline">
                Download
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
              <button className="px-6 py-2 bg-[#FFFFFF] border border-[#014A4A] text-[#014A4A] rounded-full hover:bg-[#014A4A] hover:text-[#FFFFFF] underline">
                Save
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-[#FCFCFD]">
              <thead>
                <tr className="bg-[#F2F4F7]">
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Payment Date</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">New Principal</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Interest</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Principal+Interest</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Recommended</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Actual</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Periodic</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Lump Sum</th>
                  <th className="text-left py-3 px-4 text-lg font-semibold text-gray-700">Balance c/f...</th>
                </tr>
              </thead>
              <tbody>
                {schedule.slice(0, 12).map((row) => (
                  <tr key={row.paymentDate} className=" hover:bg-gray-50">
                    <td className="py-3 px-4 text-lg">{row.paymentDate}</td>
                    <td className="py-3 px-4 text-lg">${formatCurrency(row.newPrincipal)}</td>
                    <td className="py-3 px-4 text-lg">{formatCurrency(row.interest)}</td>
                    <td className="py-3 px-4 text-lg">${formatCurrency(row.principalPlusInterest)}</td>
                    <td className="py-3 px-4 text-lg">${formatCurrency(row.recommended)}</td>
                    <td className="py-3 px-4 text-lg text-center">
                      <input 
                        type="text" 
                        placeholder="----"
                        className="w-16 text-center border-b border-gray-300 focus:border-[#B28800] focus:outline-none"
                      />
                    </td>
                    <td className="py-3 px-4 text-lg text-center">
                      <select 
                        className="w-20 text-center border-b border-gray-300 focus:border-[#B28800] focus:outline-none bg-transparent"
                        aria-label="Periodic payment option"
                      >
                        <option value="">----</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-lg text-center">
                      <input 
                        type="text" 
                        placeholder="----"
                        className="w-16 text-center border-b border-gray-300 focus:border-[#B28800] focus:outline-none"
                      />
                    </td>
                    <td className="py-3 px-4 text-lg">${formatCurrency(row.balanceCarryForward)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Repayment Schedule Tab */}
      {activeTab === 'repayment-schedule' && (
        <div className="bg-white rounded-lg p-8">
          <div className="flex justify-end gap-2 mb-6">
              <button className="px-6 py-2 border border-gray-300 rounded-full hover:bg-gray-50 flex items-center gap-2">
                Download
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
              <button className="px-6 py-2 bg-[#FFFFFF] border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50">
                Save
              </button>
            </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-normal text-gray-600">Payment Date</th>
                  <th className="text-left py-3 px-4 text-sm font-normal text-gray-600">New Principal</th>
                  <th className="text-left py-3 px-4 text-sm font-normal text-gray-600">Interest</th>
                  <th className="text-left py-3 px-4 text-sm font-normal text-gray-600">Principal+Interest</th>
                  <th className="text-left py-3 px-4 text-sm font-normal text-gray-600">Recommended</th>
                  <th className="text-left py-3 px-4 text-sm font-normal text-gray-600">Actual</th>
                </tr>
              </thead>
              <tbody>
                {schedule
                  .filter((row) => {
                    if (!selectedYear) return true
                    const rowYear = new Date(row.paymentDate).getFullYear()
                    return rowYear === selectedYear
                  })
                  .map((row, index) => (
                  <tr key={row.paymentDate} className={index % 2 === 0 ? 'bg-[#F8FAFC]' : 'bg-white'}>
                    <td className="py-3 px-4 text-sm">{row.paymentDate}</td>
                    <td className="py-3 px-4 text-sm">${formatCurrency(row.newPrincipal)}</td>
                    <td className="py-3 px-4 text-sm">{formatCurrency(row.interest)}</td>
                    <td className="py-3 px-4 text-sm">${formatCurrency(row.principalPlusInterest)}</td>
                    <td className="py-3 px-4 text-sm">${formatCurrency(row.recommended)}</td>
                    <td className="py-3 px-4 text-sm">----</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
