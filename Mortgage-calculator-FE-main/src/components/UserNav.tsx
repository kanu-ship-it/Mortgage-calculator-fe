import React from 'react'
import { useLocation } from 'react-router-dom'

type Props = {
  readonly title?: string
}

export default function UserNav({ title = '' }: Props) {
  const [profileOpen, setProfileOpen] = React.useState(false)
  const { pathname } = useLocation()

  const detectTitle = () => {
    if (title) return title
    if (pathname === '/dashboard') return 'Dashboard'
    if (pathname.startsWith('/payments')) return 'Payments'
    if (pathname.startsWith('/apartments')) return 'Apartments'
    if (pathname.startsWith('/property')) return 'Property'
    if (pathname.startsWith('/usercalculator') || pathname.startsWith('/calculator')) return 'Calculator'
    if (pathname === '/') return 'Apartments'
    return ''
  }

  const displayTitle = detectTitle()

  return (
    <header className="py-4 px-6 bg-transparent">
      <div className="container mx-auto flex items-center justify-between">
        <div>
          {displayTitle ? <h2 className="text-2xl font-bold text-gray-800">{displayTitle}</h2> : null}
        </div>

        <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                aria-label="Open profile menu"
                onClick={() => setProfileOpen((s) => !s)}
                className="w-12 h-12 rounded-full bg-[#667085] flex items-center justify-center text-lg font-medium text-white shadow"
              >
                P {/* Placeholder for profile initials */}
              </button>

              {profileOpen && (
                <>
                  <div className="absolute right-0 mt-2 w-44 bg-white border rounded-md shadow-lg text-sm z-50">
                    <div className="py-2">
                      <button type="button" className="w-full text-left px-4 py-2 hover:bg-gray-50">Profile</button>
                      {/* <a href="#" className="block px-4 py-2 hover:bg-gray-50">Settings</a> */}
                      <div className="border-t mt-2" />
                      <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50">Logout</button>
                    </div>
                  </div>
                  <div onClick={() => setProfileOpen(false)} className="fixed inset-0 z-40" />
                </>
              )}
            </div>
      </div>
    </header>
  )
}
