import { useNavigate } from 'react-router-dom';
import Navbar from '../questioniareComponents/Navbar';
import ProgressBar from '../questioniareComponents/ProgressBar';
import Footer from '../questioniareComponents/Footer';

export default function ApartmentType() {
  const navigate = useNavigate();

  const apartments = [
    { title: '2 Bedroom Apartments', price: '$661,999' },
    { title: '3 Bedroom Apartments', price: '$1,019,999' },
    { title: '4 Bedroom Maisonettes', price: '$1,369,999' },
    { title: '5 Bedroom Penthouses', price: '$4,595,999' }
  ];

  const handleNext = () => {
    navigate('/equity-contribution');
  };

  const handleBack = () => {
    navigate(-1); 
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <Navbar />
      <ProgressBar progress={10} />

      <div className="max-w-4xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-3">
          What type of apartment are you purchasing?
        </h1>
        <p className="text-center text-gray-500 mb-12">
          Begin by choosing the category that best describes the issue.
        </p>

        <div className="space-y-4 max-w-2xl mx-auto">
          {apartments.map((apt) => (
            <button
              key={apt.title}
              onClick={handleNext}
              className="w-full bg-white hover:bg-gray-50 p-8 rounded-3xl shadow-sm hover:shadow-md transition text-center"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {apt.title}
              </h3>
              <p className="text-gray-600">Base price: {apt.price}</p>
            </button>
          ))}
        </div>

        <Footer onBack={handleBack} onNext={handleNext} disableNext={false} showBack={false} />
      </div>
    </div>
  );
}