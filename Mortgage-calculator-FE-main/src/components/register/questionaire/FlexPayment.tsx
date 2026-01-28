
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../questioniareComponents/Navbar';
import ProgressBar from '../questioniareComponents/ProgressBar';
import Footer from '../questioniareComponents/Footer';




const FlexPayment = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const navigate = useNavigate();



  const handleSelect = (value: string) => {
    setSelected(value);
  };

  const handleNext = () => {
    navigate('/often-pay');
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
          Do you want flexibility to make early repayments?
        </h1>
        <p className="text-center text-gray-500 mb-12">
          Begin by choosing the category that best describes the issue.
        </p>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-2 gap-4 mb-4">
            {/* Yes Option */}
            <label className="relative">
              <input
                type="radio"
                name="repayment"
                value="yes"
                checked={selected === 'yes'}
                onChange={() => handleSelect('yes')}
                aria-label="Yes - flexible early repayments"
                className="peer sr-only"
              />
              <div className="bg-white p-8 rounded-3xl shadow-sm cursor-pointer transition hover:shadow-md peer-checked:ring-2 peer-checked:ring-teal-900 peer-checked:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-lg text-gray-900">Yes</span>
                  <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-teal-900 peer-checked:bg-teal-900">
                    {selected === 'yes' && (
                      <div className="w-3 h-3 rounded-full bg-white"></div>
                    )}
                  </div>
                </div>
              </div>
            </label>

            {/* No Option */}
            <label className="relative">
              <input
                type="radio"
                name="repayment"
                value="no"
                checked={selected === 'no'}
                onChange={() => handleSelect('no')}
                aria-label="No - not flexible"
                className="peer sr-only"
              />
              <div className="bg-white p-8 rounded-3xl shadow-sm cursor-pointer transition hover:shadow-md peer-checked:ring-2 peer-checked:ring-teal-900 peer-checked:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-lg text-gray-900">No</span>
                  <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-teal-900 peer-checked:bg-teal-900">
                    {selected === 'no' && (
                      <div className="w-3 h-3 rounded-full bg-white"></div>
                    )}
                  </div>
                </div>
              </div>
            </label>
          </div>

          {/* Not sure Option */}
          <label className="relative block">
            <input
              type="radio"
              name="repayment"
              value="not-sure"
              checked={selected === 'not-sure'}
              onChange={() => handleSelect('not-sure')}
              aria-label="Not sure about flexibility"
              className="peer sr-only"
            />
            <div className="bg-white p-8 rounded-3xl shadow-sm cursor-pointer transition hover:shadow-md peer-checked:ring-2 peer-checked:ring-teal-900 peer-checked:shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-lg text-gray-900">Not sure</span>
                <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-teal-900 peer-checked:bg-teal-900">
                  {selected === 'not-sure' && (
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                  )}
                </div>
              </div>
            </div>
          </label>
        </div>

       <Footer onBack={handleBack} onNext={handleNext} disableNext={!selected}/>
      </div>
    </div>
  );
};

export default FlexPayment;