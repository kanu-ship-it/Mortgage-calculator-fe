import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, reset } = useAuthStore();

  const baseLinks = [
    { label: 'THE COOPERATIVE', to: '/' },
    { label: 'ABOUT', to: '/' },
    { label: 'APARTMENTS', to: '/' },
    { label: 'CALCULATOR', to: '/calculator' },
    { label: 'BLOG', to: '/' },
    { label: 'CONTACT', to: '/' },
    { label: 'SIGN UP', to: '/signup' }
  ];

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    reset();
    navigate('/');
  };

  return (
    <header className="bg-[#003333] shadow">
      <div className="container  mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-sky-600">
          <img src="/Louisville_logo.svg" alt="Louisville Logo" title="Louisville Logo" />
        </Link>
        <nav className="flex items-center space-x-6">
          {baseLinks.map((link) => (
            <Link key={link.label} className="text-gray-400 font-semibold hover:text-[#BAA360]" to={link.to}>
              {link.label}
            </Link>
          ))}
          {isAuthenticated ? (
            <Link to="/logout" onClick={handleLogout} className="text-gray-400 font-semibold hover:text-[#BAA360]">
              LOG OUT
            </Link>
          ) : (
            <Link className="text-gray-400 font-semibold hover:text-[#BAA360]" to="/login">
              LOG IN
            </Link>
          )}
        </nav>
        
        
        <div className="sm:hidden">
          <button aria-label="menu" className="text-gray-600">☰</button>
        </div>
      </div>
    </header>
  )
}
