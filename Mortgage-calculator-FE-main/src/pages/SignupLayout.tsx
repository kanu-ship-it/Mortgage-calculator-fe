import {  Outlet, useLocation, useNavigate } from 'react-router-dom';
import SignupHeader from '../components/SignupHeader';

const tabs = [
  { key: 'individual', label: 'Individual', base: '/signup/step1' },
  { key: 'joint', label: 'Joint Owner', base: '/signup/joint-owner' },
  { key: 'agent', label: 'Agent', base: '/signup/agent/step1' },
  { key: 'corporate', label: 'Corporate', base: '/signup/corporate/step1' }
];

const titles: Record<string, string> = {
  individual: 'Individual Signup Form',
  joint: 'Joint Owner Signup Form',
  agent: 'Agent Sign Up Form',
  corporate: 'Corporate Sign Up Form'
};

export default function SignUpLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeKey = (() => {
    if (location.pathname.startsWith('/signup/joint-owner')) return 'joint';
    if (location.pathname.startsWith('/signup/agent')) return 'agent';
    if (location.pathname.startsWith('/signup/corporate')) return 'corporate';
    return 'individual';
  })();

  return (
    <div className="min-h-screen bg-[#f8f6f3]">
      <SignupHeader />
      <div className="max-w-4xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-normal text-[#8b6f47] text-center mb-2">{titles[activeKey]}</h1>
        <p className="text-center text-gray-600 mb-12">Please complete the signup steps</p>

        <div className="flex justify-center gap-8 mb-16">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => navigate(t.base)}
              className={`px-6 py-2 ${activeKey === t.key ? 'bg-[#d4af37] text-[#0a3d3d] font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <Outlet />
      </div>
    </div>
  );
}
