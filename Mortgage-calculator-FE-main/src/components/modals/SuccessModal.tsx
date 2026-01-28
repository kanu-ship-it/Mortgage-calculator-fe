import { CheckCircle } from 'lucide-react'

interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
        </div>
        
        <h2 className="text-xl font-semibold mb-2">Request has been sent</h2>
        <p className="text-gray-600 mb-6">
          Your request has been sent and request will be reviewed and Louisville will get back to you shortly.
        </p>

        <button
          onClick={onClose}
          className="w-full px-6 py-2 bg-[#A37E2C] text-white rounded hover:opacity-90"
        >
          Okay
        </button>
      </div>
    </div>
  )
}
