import React, { useMemo, useState } from 'react'

interface MortgagePlan {
  id: number
  title: string
  author: string
  monthly: number
  years: number
  equity: string
  note?: string
  planName: string
  userEmail: string
  frequency: string
}

const initialPlans: MortgagePlan[] = [
  {
    id: 1,
    title: 'Mortgage Plan 1',
    author: 'Adedolapo Adeeyo',
    monthly: 3500,
    years: 18,
    equity: '20%/80%',
    note: 'Plan if lumpsum is every decade',
    planName: 'Mortgage Plan 1',
    userEmail: 'chinedu.okonkwo3@gmail.com',
    frequency: 'Every decade'
  },
  {
    id: 2,
    title: 'Mortgage Plan 2',
    author: 'Adedolapo Adeeyo',
    monthly: 4500,
    years: 20,
    equity: '20%/80%',
    note: '',
    planName: 'Mortgage Plan 2',
    userEmail: 'mortgage.user@example.com',
    frequency: 'Monthly'
  },
  {
    id: 3,
    title: 'LO2-1 Ocean View',
    author: 'Tijani Yususff',
    monthly: 3500,
    years: 18,
    equity: '20%/80%',
    note: '',
    planName: 'Ocean View Plan',
    userEmail: 'ocean.view@example.com',
    frequency: 'Quarterly'
  },
  {
    id: 4,
    title: 'Canal View L04- 03',
    author: 'Adedolapo Adeeyo',
    monthly: 3000,
    years: 15,
    equity: '30%/70%',
    note: '',
    planName: 'Canal View Plan',
    userEmail: 'canal.view@example.com',
    frequency: 'Monthly'
  }
]

const formatCurrency = (value: number) => `$${value.toLocaleString()}/month`

export const FinancingOptionPage: React.FC = () => {
  const [plans, setPlans] = useState<MortgagePlan[]>(initialPlans)
  const [editingPlan, setEditingPlan] = useState<MortgagePlan | null>(null)
  const [formState, setFormState] = useState({
    planName: '',
    userEmail: '',
    note: '',
    frequency: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const sortedPlans = useMemo(() => plans, [plans])

  const openEdit = (plan: MortgagePlan) => {
    setEditingPlan(plan)
    setFormState({
      planName: plan.planName,
      userEmail: plan.userEmail,
      note: plan.note || '',
      frequency: plan.frequency
    })
    setErrors({})
  }

  const closeModal = () => {
    setEditingPlan(null)
    setErrors({})
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      const next = { ...errors }
      delete next[name]
      setErrors(next)
    }
  }

  const savePlan = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingPlan) return

    const newErrors: Record<string, string> = {}
    if (!formState.planName.trim()) newErrors.planName = 'Plan name is required'
    if (!formState.userEmail.trim()) newErrors.userEmail = 'User email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.userEmail)) newErrors.userEmail = 'Invalid email'
    if (!formState.frequency.trim()) newErrors.frequency = 'Select a plan frequency'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setPlans((prev) =>
      prev.map((p) =>
        p.id === editingPlan.id
          ? {
              ...p,
              planName: formState.planName,
              userEmail: formState.userEmail,
              note: formState.note,
              frequency: formState.frequency
            }
          : p
      )
    )

    closeModal()
  }

  return (
    <div className="p-6 sm:p-10 bg-white min-h-screen">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">Financing Option</h1>
          <p className="text-sm text-gray-500 mt-1">Review your saved mortgage plans and proceed when ready.</p>
        </div>
      </div>

      <div className="space-y-4">
        {sortedPlans.map((plan) => (
          <div key={plan.id} className="border border-gray-200 rounded-xl p-4 sm:p-5 shadow-sm bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#073633] flex items-center justify-center text-white text-lg font-semibold">
                  {plan.title.charAt(0)}
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-800">{plan.title}</h2>
                  <p className="text-xs text-gray-500">{plan.author}</p>
                  <p className="text-xs text-gray-600 mt-2">
                    {formatCurrency(plan.monthly)} • {plan.years} years • ${plan.monthly * 12 * plan.years / 1000}k equity ({plan.equity})
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openEdit(plan)}
                  className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded hover:border-[#8b6f47] hover:text-[#8b6f47] transition"
                >
                  <span>✏️</span>
                  <span className="text-sm">Edit</span>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 bg-[#8b6f47] text-white px-4 py-2 rounded hover:bg-[#6d5838] transition"
                >
                  <span>Proceed</span>
                  <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingPlan && (
        <div className="fixed inset-0 z-40 flex items-start justify-center bg-black/50 p-4 sm:p-8 overflow-auto">
          <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6 sm:p-8 mt-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Save your Mortgage</h3>
                <p className="text-sm text-gray-500">Update details for this mortgage plan.</p>
              </div>
              <button type="button" onClick={closeModal} className="text-gray-400 hover:text-gray-600 text-xl" aria-label="Close">
                ×
              </button>
            </div>

            <form onSubmit={savePlan} className="space-y-4">
              <div>
                <label htmlFor="planName" className="block text-sm text-gray-700 mb-1">Plan name <span className="text-red-500">*</span></label>
                <input
                  id="planName"
                  name="planName"
                  value={formState.planName}
                  onChange={handleChange}
                  className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#8b6f47] ${errors.planName ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Mortgage Plan"
                />
                {errors.planName && <p className="text-xs text-red-500 mt-1">{errors.planName}</p>}
              </div>

              <div>
                <label htmlFor="userEmail" className="block text-sm text-gray-700 mb-1">User Email <span className="text-red-500">*</span></label>
                <input
                  id="userEmail"
                  name="userEmail"
                  type="email"
                  value={formState.userEmail}
                  onChange={handleChange}
                  className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#8b6f47] ${errors.userEmail ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="you@example.com"
                />
                {errors.userEmail && <p className="text-xs text-red-500 mt-1">{errors.userEmail}</p>}
              </div>

              <div>
                <label htmlFor="note" className="block text-sm text-gray-700 mb-1">Note</label>
                <input
                  id="note"
                  name="note"
                  value={formState.note}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#8b6f47]"
                  placeholder="Add a note"
                />
              </div>

              <div>
                <label htmlFor="frequency" className="block text-sm text-gray-700 mb-1">Plan frequency</label>
                <select
                  id="frequency"
                  name="frequency"
                  value={formState.frequency}
                  onChange={handleChange}
                  className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#8b6f47] ${errors.frequency ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">Select frequency</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Yearly">Yearly</option>
                  <option value="Every decade">Every decade</option>
                </select>
                {errors.frequency && <p className="text-xs text-red-500 mt-1">{errors.frequency}</p>}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button type="button" onClick={closeModal} className="px-4 py-2 text-gray-600 hover:text-gray-800">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-[#8b6f47] text-white rounded hover:bg-[#6d5838] transition">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default FinancingOptionPage
