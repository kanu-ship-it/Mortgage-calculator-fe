
import { Grid, Users, FileText, ChevronDown } from 'lucide-react';

interface SidebarProps {
  activeMenu?: string;
}

export default function Sidebar({ activeMenu = 'Apartments' }: Readonly<SidebarProps>) {
    const menuItems = [
        { name: 'Dashboard', icon: Grid, path: '/dashboard' },
        { name: 'Apartments', icon: Users, path: '/apartments' },
        { name: 'Users', icon: FileText, path: '/users' },
         { name: 'Offer letters', icon: Grid, path: '/Offer letters' }
    ];


    return (
        <div className='w-56 bg-white border-r border-gray-200 flex flex-col h-screen'>
            {/*logo*/}
            <div className='p-6 border-b border-gray-200'>
                <div className='flex items-center space-x-2'>
                    <div className='text-yellow-600'>
                        <svg className="w-8 h-8" viewBox="0 0 40 40" fill="currentColor">
              <path d="M20 5L15 15h10l-5-10zM10 18h20v15H10V18z" />
              <rect x="15" y="20" width="3" height="3" fill="#134e4a" />
              <rect x="22" y="20" width="3" height="3" fill="#134e4a" />
            </svg>

                    </div>
                    <span className='text-yellow-600 font-semibold text-lg'>LOUISVILLE</span>

                </div>
            </div>
            {/*navigation*/}

            <nav className='flex-1 p-4'>
                {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeMenu === item.name;
          
          return (
            <button
              key={item.name}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition mb-2 ${
                isActive
                  ? 'bg-teal-900 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </button>
          );
        })}
            </nav>


            {/*user profilw*/}

            <div className='p-4 border-t border-gray-200'>
                <div className='flex items-center space-x-3'>
                    <div className='w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center'>
                        <span className='text-gray-600 font-medium'>VJ</span>

                    </div>
                    <div className='flex-1'>
                        <p className='text-sm font-medium text-gray-900'>Voke John</p>
                        <p className='text-xs text-gray-500'>Finance</p>
                    </div>
                    <ChevronDown className='w-4 h-4 text-gray-600' />

            </div>
            <p >2026 Louisville, Ltd</p>
        </div>
        </div>
    );
}
