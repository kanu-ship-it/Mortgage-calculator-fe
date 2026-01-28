import { useState, useMemo } from 'react'
import MortgageResults from '../components/MortgageResults'
import MilestoneBreakdown from '../components/MilestoneBreakdown'
import mockUserData from '../data/mockUserData.json'

type CalculatorTab = 'new-apartment' | 'buy-back' | 'refinancing'

export default function Calculator() {
  const apartmentTypes = useMemo(() => mockUserData.newApartment?.apartmentTypes ?? [], [])
  const defaultApartmentType = apartmentTypes[0]
  const durationOptions = mockUserData.options?.durationsMonths ?? [120, 180, 240, 300, 360]
  const buyBackDurationOptions = mockUserData.options?.buyBackDurationsMonths ?? [240, 180, 120]

  const [activeTab, setActiveTab] = useState<CalculatorTab>('new-apartment')
  const [product, setProduct] = useState(mockUserData.newApartment?.product ?? 'Louisville')
  const [selectedBeds, setSelectedBeds] = useState(defaultApartmentType?.bedrooms ?? 1)
  const [upfront, setUpfront] = useState('0.00')
  const [duration, setDuration] = useState(String(mockUserData.newApartment?.defaultDurationMonths ?? 240))
  const [startDate, setStartDate] = useState(mockUserData.newApartment?.defaultStartDate ?? '2025-04-23')
  const [maturityAmount, setMaturityAmount] = useState(String(mockUserData.newApartment?.maturityAmount ?? '0'))
  const [showResults, setShowResults] = useState(false)

  const matchedApartmentType = useMemo(
    () => apartmentTypes.find((t) => t.bedrooms === selectedBeds),
    [selectedBeds, apartmentTypes]
  )
  const apartmentPrice = String(matchedApartmentType?.apartmentPrice ?? '0')
  const loanAmount = String(matchedApartmentType?.loanAmountLimit ?? '0')
  const interestRate = String(matchedApartmentType?.interestRatePercent ?? '10')

  // Buy-back tab state
  const [outstandingPrice, setOutstandingPrice] = useState('600000')
  const [accessBankBuyBack, setAccessBankBuyBack] = useState('480000')
  const [otherCoopBuyBack, setOtherCoopBuyBack] = useState('0.00')
  const [buyBackProduct, setBuyBackProduct] = useState('Louisville')
  const [buyBackDuration, setBuyBackDuration] = useState(String(mockUserData.buyBack?.durationMonths ?? 240))

  const tabs: Array<{ key: CalculatorTab; label: string }> = [
    { key: 'new-apartment', label: 'New Apartment' },
    { key: 'buy-back', label: 'Buy back' },
    { key: 'refinancing', label: 'Refinancing' }
  ]

  const bedOptions = Array.from(new Set(apartmentTypes.map((t) => t.bedrooms))).sort((a, b) => a - b)

  const handleCalculate = () => {
    const price = Number.parseFloat(apartmentPrice)
    const loan = Number.parseFloat(loanAmount)
    const months = Number.parseInt(duration)
    const rate = Number.parseFloat(interestRate) / 100 / 12 // Monthly interest rate

    if (loan && months && rate) {
      // Basic maturity estimation using price, loan, and duration; backend will refine.
      const totalInterest = loan * rate * months
      const total = price + totalInterest

      setShowResults(true)
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('mortgage-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
      setMaturityAmount(total.toFixed(2))
    }
  }

  const formatCurrency = (value: string) => {
    const num = Number.parseFloat(value.replaceAll(',', ''))
    return Number.isNaN(num) ? value : new Intl.NumberFormat('en-US').format(num)
  }

  const renderNewApartmentForm = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Product */}
        <div>
          <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-2">Product</label>
          <select
            id="product"
            aria-label="Product"
            value={product}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setProduct(e.target.value)}
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          >
            {(mockUserData.options?.products ?? ['Louisville']).map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        {/* Select Apartment */}
        <div>
          <label htmlFor="selectedBeds" className="block text-sm font-medium text-gray-700 mb-2">Select Apartment</label>
          <select
            id="selectedBeds"
            aria-label="Select Apartment"
            value={selectedBeds}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedBeds(Number(e.target.value))}
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          >
            {bedOptions.map((beds) => (
              <option key={beds} value={beds}>
                {beds} bedroom apartment
              </option>
            ))}
          </select>
        </div>

        {/* Apartment Price */}
        <div>
          <label htmlFor="apartmentPrice" className="block text-sm font-medium text-gray-700 mb-2">Apartment Price</label>
          <input
            id="apartmentPrice"
            type="text"
            value={`$${formatCurrency(apartmentPrice)}`}
            readOnly
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-gray-100 text-gray-700 focus:outline-none"
          />
        </div>

        {/* Loan Amount Limit */}
        <div>
          <label htmlFor="loanAmount" className="block text-sm font-medium text-gray-700 mb-2">Loan Amount Limit</label>
          <input
            id="loanAmount"
            type="text"
            value={`$${formatCurrency(loanAmount)}`}
            readOnly
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-gray-100 text-gray-700 focus:outline-none"
          />
        </div>

        {/* Upfront */}
        <div>
          <label htmlFor="upfront" className="block text-sm font-medium text-gray-700 mb-2">Upfront</label>
          <input
            id="upfront"
            type="text"
            placeholder="$0.00"
            value={`$${upfront}`}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUpfront(e.target.value.replaceAll(/[$]/g, ''))}
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          />
        </div>

        {/* Duration */}
        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
          <select
            id="duration"
            aria-label="Duration"
            value={duration}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setDuration(e.target.value)}
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          >
            {durationOptions.map((months) => (
              <option key={months} value={months}>{`${months} months (${Math.round(months / 12)} years)`}</option>
            ))}
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
          <input
            id="startDate"
            type="date"
            value={startDate}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value)}
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          />
        </div>

        {/* Interest Amount */}
        <div>
          <label htmlFor="interestRate" className="block text-sm font-medium text-gray-700 mb-2">Interest Rate (%)</label>
          <input
            id="interestRate"
            type="text"
            value={interestRate}
            readOnly
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-gray-100 text-gray-700 focus:outline-none"
          />
        </div>

        {/* Maturity Amount */}
        <div className="md:col-span-2">
          <label htmlFor="maturityAmount" className="block text-sm font-medium text-gray-700 mb-2">Maturity Amount</label>
          <input
            id="maturityAmount"
            type="text"
            value={`$${formatCurrency(maturityAmount)}`}
            readOnly
            className="w-full px-4 py-3 rounded-full border border-gray-300 bg-gray-100 text-gray-700 focus:outline-none"
          />
        </div>
      </div>

      {/* Calculate Button */}
      <div className="flex justify-end mt-8">
        <button
          onClick={handleCalculate}
          className="px-8 py-5 bg-[#073633] text-white rounded-full font-semibold hover:bg-[#0a4a46] transition-colors flex items-center gap-2"
        >
          CALCULATE
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
    </>
  )

  const renderBuyBackForm = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Outstanding Apartment Price */}
        <div>
          <label htmlFor="outstandingPrice" className="block text-sm font-medium text-gray-700 mb-2">Outstanding Apartment Price (USD)</label>
          <input
            id="outstandingPrice"
            type="text"
            value={`$${formatCurrency(outstandingPrice)}`}
            onChange={(e) => setOutstandingPrice(e.target.value.replaceAll(/[$,]/g, ''))}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          />
        </div>

        {/* Access Bank Buy Back */}
        <div>
          <label htmlFor="accessBankBuyBack" className="block text-sm font-medium text-gray-700 mb-2">Access Bank Buy Back (NGN)</label>
          <input
            id="accessBankBuyBack"
            type="text"
            value={`₦${formatCurrency(accessBankBuyBack)}`}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAccessBankBuyBack(e.target.value.replaceAll(/[₦,]/g, ''))}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          />
        </div>

        {/* Other TotalEnergies Coop Buy Back */}
        <div>
          <label htmlFor="otherCoopBuyBack" className="block text-sm font-medium text-gray-700 mb-2">Other TotalEnergies Coop Buy Back (NGN)</label>
          <input
            id="otherCoopBuyBack"
            type="text"
            placeholder="$0.00"
            value={`₦${otherCoopBuyBack}`}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOtherCoopBuyBack(e.target.value.replaceAll('₦', ''))}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          />
        </div>

        {/* Buy Back Amount (Access Bank + Other Coops) */}
        <div>
          <label htmlFor="buyBackAmount" className="block text-sm font-medium text-gray-700 mb-2">Buy Back Amount (Access Bank + Other Coops)</label>
          <select
            id="buyBackAmount"
            aria-label="Buy Back Amount"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          >
            <option>Louisville</option>
          </select>
        </div>

        {/* Product */}
        <div>
          <label htmlFor="buyBackProduct" className="block text-sm font-medium text-gray-700 mb-2">Product</label>
          <select
            id="buyBackProduct"
            aria-label="Product"
            value={buyBackProduct}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setBuyBackProduct(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          >
            {(mockUserData.options?.products ?? ['Louisville']).map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        {/* Duration */}
        <div>
          <label htmlFor="buyBackDuration" className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
          <select
            id="buyBackDuration"
            aria-label="Duration"
            value={buyBackDuration}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setBuyBackDuration(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#BAA360]"
          >
            {buyBackDurationOptions.map((months) => (
              <option key={months} value={months}>{`${months} Months`}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Interest Rate Note */}
      <div className="mt-6">
        <div className="block text-sm font-medium text-gray-700 mb-2">Interest Rate</div>
        <p className="text-sm text-[#B28800] bg-[#FFF9E8] px-4 py-3 rounded-lg">
          Our negotiated rates exclusive of 1% insurance Atlantic City Coop (ACUOP)
        </p>
      </div>

      {/* Calculate Button */}
      <div className="flex justify-end mt-8">
        <button
          onClick={handleCalculate}
          className="px-8 py-5 bg-[#073633] text-white rounded-full font-semibold hover:bg-[#0a4a46] transition-colors flex items-center gap-2"
        >
          CALCULATE
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
    </>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className=" mb-12">
            <h1 className="text-5xl font-bold mb-6">Estimate your monthly mortgage payment</h1>
            <p className="text-gray-600 text-lg">Use this free mortgage calculator to estimate your monthly mortgage payments</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 mb-8 border-3 border-[#F2F4F7] py-4 px-6 rounded-full w-max">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`pb-3 px-2 py-2 font-semibold ${
                  activeTab === tab.key
                    ? 'text-[#B28800] bg-[#FFF9E8]   rounded-full items-center font-bold'
                    : 'text-gray-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="bg-[#FEF9F0] rounded-lg p-8">
            {activeTab === 'new-apartment' && renderNewApartmentForm()}
            {activeTab === 'buy-back' && renderBuyBackForm()}

            {activeTab === 'refinancing' && (
              <div className="text-center py-12 text-gray-500">
                Refinancing calculator coming soon...
              </div>
            )}
          </div>
          
          {/* Results Section */}
          {showResults && (
            <div className="flex flex-col justify-center">
              
                <MilestoneBreakdown
                    milestones={[]}
                    totalAmount={Number.parseFloat(maturityAmount)}
                />
                <div id="mortgage-results">
                    <MortgageResults
                        loanAmount={Number.parseFloat(loanAmount)}
                        interestRate={Number.parseFloat(interestRate)}
                        duration={Number.parseInt(duration)}
                        startDate={startDate}
                        apartmentPrice={Number.parseFloat(apartmentPrice)}
                        upfront={Number.parseFloat(upfront)}
                    />
                </div>
              
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
