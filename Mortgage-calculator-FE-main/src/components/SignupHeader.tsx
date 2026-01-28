import { useNavigate } from 'react-router-dom';

export default function SignupHeader() {
  const navigate = useNavigate();

  return (
    <header className="bg-[#0a3d3d] px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
         
            <div className="flex items-center gap-2">
              <div onClick={() => navigate('/')}>
              <img src="/Louisville_logo.svg" alt="Logo" className="h-24 w-24 cursor-pointer" />
              </div>
          
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={() => navigate('/signup/step1')}
            className="text-[#d4af37] text-sm font-medium hover:text-[#e5c158] transition"
            aria-label="Sign up"
          >
            SIGN UP
          </button>

          <button
            onClick={() => navigate('/login')}
            className="text-white text-sm font-medium hover:text-gray-200 transition flex items-center gap-2"
            aria-label="Log in"
          >
            <span className="text-[#d4af37]">●</span>
            LOG IN
          </button>
        </div>
      </div>
    </header>
  );
}
