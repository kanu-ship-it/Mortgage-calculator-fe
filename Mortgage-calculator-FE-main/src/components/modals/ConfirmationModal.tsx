
interface ConfirmationModalProps {
  readonly isOpen: boolean
  readonly onClose: () => void
  readonly onConfirm: () => void
  readonly type: 'request' | 'proposal'
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  type
}: ConfirmationModalProps) {
  if (!isOpen) return null

  const title = type === 'request' ? 'Request apartment' : 'Proposal request'
  const message = type === 'request' 
    ? 'Are you sure you want to request this apartment?'
    : 'Continue with your request for a milestone proposal'

  return (
    <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-xl font-semibold text-center mb-4">{title}</h2>
        <p className="text-gray-600 text-center mb-6">{message}</p>

        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-6 py-2 bg-[#A37E2C] text-white rounded hover:opacity-90"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  )
}
