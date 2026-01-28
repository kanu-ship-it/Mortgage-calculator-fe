import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import Navbar from '../questioniareComponents/Navbar';
import ProgressBar from '../questioniareComponents/ProgressBar';
import Footer from '../questioniareComponents/Footer';

export default function ViewSelection() {
  const navigate = useNavigate();
  const views = ['Ocean View', 'Grand (Canal View)'];
  const [selected] = useState<string | null>(null);

  const handleNext = () => {
    // Navigate to next page (you can define the route)
    navigate('/Equity-Contribution');
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <Navbar />
      <ProgressBar progress={20} />

      <div className="max-w-4xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-3">
          What view would you like?
        </h1>

        <p className="text-center text-gray-500 mb-12">
          Begin by choosing the category that best describes the issue.
        </p>

        <div className="space-y-4 max-w-2xl mx-auto">
          {views.map((view) => (
            <button
              key={view}
              onClick={handleNext}
              className="w-full bg-white hover:bg-gray-50 p-8 rounded-3xl shadow-sm hover:shadow-md transition text-center"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {view}
              </h3>
            </button>
          ))}
        </div>

        <Footer onBack={handleBack} onNext={handleNext} disableNext={!selected}/>
      </div>
    </div>
  );
}