import React, { useEffect, useState } from 'react'

export type BuybackMigrationModalProps = {
  open: boolean
  memberName: string
  amountLabel: string
  partnerName: string
  dataTransferLink?: string
  onClose: () => void
  onConfirm: (consentGiven: boolean) => void
}

// Reusable modal for the buyback data-migration consent flow.
const BuybackMigrationModal: React.FC<BuybackMigrationModalProps> = ({
  open,
  memberName,
  amountLabel,
  partnerName,
  dataTransferLink,
  onClose,
  onConfirm
}) => {
  const [consent, setConsent] = useState(false)

  // Reset consent whenever the modal is opened/closed
  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => setConsent(false), 0)
      return () => clearTimeout(timer)
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex justify-end p-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>
        </div>

        <div className="px-6 pb-6 sm:px-10 sm:pb-10">
          <div className="space-y-4">
            <div>
              <p className="text-lg text-[#8b6f47] font-semibold">Hello {memberName},</p>
              <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                Thank you for being a TEHC member. Kindly consent to a buyback amount of {amountLabel} being the mortgage
                facility you had initially accessed and a transfer of your data.
              </p>
            </div>

            <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#8b6f47]"
              />
              <span>
                I agree to my data transfer to{' '}
                {dataTransferLink ? (
                  <a href={dataTransferLink} className="text-[#8b6f47] underline" target="_blank" rel="noreferrer">
                    {partnerName}
                  </a>
                ) : (
                  <span className="text-[#8b6f47]">{partnerName}</span>
                )}
              </span>
            </label>

            <div className="relative border border-gray-200 rounded-2xl p-6 sm:p-8 bg-white">
              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center bg-gray-50 text-xs text-gray-600">
                    mortgage facility
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <svg viewBox="0 0 200 80" className="w-full max-w-xs text-[#c9a66b]" aria-hidden="true">
                    <path
                      d="M5 60 C 60 10, 140 10, 195 60"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M5 50 C 70 20, 130 20, 195 50"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="4 6"
                    />
                    <path
                      d="M5 70 C 80 40, 120 40, 195 70"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="6 8"
                    />
                  </svg>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full border border-[#c9a66b] flex items-center justify-center text-xs text-[#c48a2a] font-semibold">
                    {partnerName}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => onConfirm(consent)}
                disabled={!consent}
                className={`px-6 sm:px-10 py-3 rounded-md text-sm font-medium transition flex items-center gap-2 ${
                  consent ? 'bg-[#8b6f47] text-white hover:bg-[#6d5838]' : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                Migrate
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BuybackMigrationModal
