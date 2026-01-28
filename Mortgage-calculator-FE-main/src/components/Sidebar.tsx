import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const links = [
    { label: 'Dashboard', to: '/dashboard', icon: '🏠' },
    { label: 'Apartments', to: '/apartments', icon: '🏢' },
    { label: 'Calculator', to: '/usercalculator', icon: '🧮' },
    { label: 'Payments', to: '/payments', icon: '📄' },
        { label: 'Financing Option', to: '/financing', icon: '💳' },
        { label: 'Profile', to: '/profile', icon: '👤' },
    
    

  ]

  return (
    <aside className="w-64 lg:w-72 min-h-screen bg-[#073633] text-white flex flex-col justify-between overflow-y-auto">
        <div>
            <div className="px-4 sm:px-6 py-4 sm:py-6 flex items-center">
                <img src="/Louisville_logo.svg" alt="logo" className="w-20 sm:w-28" />
            </div>

            <nav className="px-3 sm:px-4 space-y-1 sm:space-y-2 mt-4 sm:mt-6">
                {links.map((l) => (
                    <NavLink
                        key={l.to}
                        to={l.to}
                        className={({ isActive }) =>
                            `flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-medium hover:bg-[#0b4f49] transition-colors ${isActive ? 'bg-[#0b4f49] text-[#E8C97A]' : 'text-gray-200'}`
                        }
                    >
                        <span className="text-base sm:text-lg">{l.icon}</span>
                        <span className="hidden sm:inline">{l.label}</span>
                    </NavLink>
                ))}
            </nav>
        </div>

        <div className="px-3 sm:px-4 py-4 sm:py-6">
            <div className="space-y-2 sm:space-y-3">
                <button type="button" className="w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm text-gray-200 hover:bg-[#0b4f49] transition-colors">
                    <span>❓</span>
                    <span className="hidden sm:inline">Help & Support</span>
                </button>
                <button type="button" className="w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm text-gray-200 hover:bg-[#0b4f49] transition-colors">
                    <span>🚪</span>
                    <span className="hidden sm:inline">Logout</span>
                </button>
            </div>
        </div>
    </aside>
  )
}
