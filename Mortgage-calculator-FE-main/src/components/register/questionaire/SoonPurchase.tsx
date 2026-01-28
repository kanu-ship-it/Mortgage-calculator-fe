

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Navbar from '../questioniareComponents/Navbar';
import ProgressBar from '../questioniareComponents/ProgressBar';
import Footer from '../questioniareComponents/Footer';

export default function SoonPurchase() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const options = [
    '0-3 months',
    '3-6 months',
    '6-12 months',
    'just window shopping',
  ];

  const toggle = () => setIsOpen((s) => !s);
  
  const handleSelect = (option: string) => {
    setSelected(option);
    setIsOpen(false);
  };

  const handleNext = () => {
    navigate('/speak-mortgage');
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <Navbar />
      <ProgressBar progress={15} />

      <div className="max-w-4xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-3">
          How soon are you looking to purchase?
        </h1>
        <p className="text-center text-gray-500 mb-12">
          Begin by choosing the category that best describes the issue.
        </p>

        <div className="max-w-2xl mx-auto">
          <button
            type="button"
            onClick={toggle}
            aria-expanded={isOpen ? "true" : "false"}
            className={`w-full bg-white p-6 shadow-sm hover:shadow-md transition flex justify-between items-center ${
              isOpen ? 'rounded-t-2xl' : 'rounded-2xl'
            }`}
          >
            <span className={selected ? 'text-gray-700' : 'text-gray-500'}>
              {selected ?? 'Select how soon you are looking to purchase'}
            </span>

            <ChevronDown
              className={`w-5 h-5 text-gray-400 transition-transform ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isOpen && (
            <div className="bg-white rounded-b-2xl shadow-sm border-t border-gray-100">
              {options.map((option) => (
                <label
                  key={option}
                  className="flex justify-between items-center p-6 border-t border-gray-100 hover:bg-gray-50 cursor-pointer transition"
                >
                  <span className="text-gray-700">{option}</span>
                  <input
                    type="radio"
                    name="equity"
                    value={option}
                    checked={selected === option}
                    onChange={() => handleSelect(option)}
                    className="w-5 h-5 text-teal-900 accent-teal-900"
                  />
                </label>
              ))}
            </div>
          )}
        </div>

        <Footer onBack={handleBack} onNext={handleNext} disableNext={!selected}/>
      </div>
    </div>
  );
}