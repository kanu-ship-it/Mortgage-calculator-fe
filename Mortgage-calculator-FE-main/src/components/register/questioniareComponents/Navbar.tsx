export default function Navbar() {
  return (
    <div className="bg-teal-900 px-8 py-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <div className="text-yellow-600">
            <svg className="w-12 h-12" viewBox="0 0 40 40" fill="currentColor">
              <path d="M20 5L15 15h10l-5-10zM10 18h20v15H10V18z" />
              <rect x="15" y="20" width="3" height="3" fill="#134e4a" />
              <rect x="22" y="20" width="3" height="3" fill="#134e4a" />
              <rect x="15" y="26" width="3" height="3" fill="#134e4a" />
              <rect x="22" y="26" width="3" height="3" fill="#134e4a" />
            </svg>
          </div>
        </div>
        <button className="bg-white text-teal-900 px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition">
          Save & Exit
        </button>
      </div>
    </div>
  );
}
