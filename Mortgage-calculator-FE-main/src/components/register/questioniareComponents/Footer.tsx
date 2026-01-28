interface FooterProps {
  onBack: () => void;
  onNext: () => void;
  showBack?: boolean;
  showNext?: boolean;
  disableNext?: boolean;
}

export default function Footer({ onBack, onNext, showBack = true, showNext = true, disableNext = false }: Readonly<FooterProps>) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex justify-between items-center max-w-2xl mx-auto">
          {showBack ? (
            <button
              onClick={onBack}
              className="px-8 py-3 border-2 border-gray-300 rounded-full text-gray-700 font-medium hover:bg-gray-50 transition"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}

          {showNext && (
            <button
              onClick={onNext}
              disabled={disableNext}
              className={`px-8 py-3 rounded-full font-medium transition ${
                disableNext
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-teal-900 text-white hover:bg-teal-800'
              }`}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}