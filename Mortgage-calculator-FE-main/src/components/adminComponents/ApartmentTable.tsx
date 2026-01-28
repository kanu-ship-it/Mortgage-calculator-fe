// ApartmentTable.tsx - Complete single component
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import EditDetailsModal from './modals/EditDetailsModal';

interface Apartment {
  code: string;
  type: string;
  view: string;
  status: string;
  price: string;
  dateListed: string;
  datePurchased: string;
  description?: string;
  attachments?: Array<{ name: string; size: string }>;
  buyer?: {
    name: string;
    email: string;
    phone: string;
    datePurchased: string;
  };
  milestones?: Array<{
    date: string;
    milestone: string;
    milestoneAmount: string;
    equity: string;
    equityAmount: string;
    mortgage: string;
    mortgageAmount: string;
    status: string;
  }>;
}

interface ApartmentTableProps {
  apartments: Apartment[];
}

export default function ApartmentTable({ apartments }: Readonly<ApartmentTableProps>) {
  const navigate = useNavigate();
  const [typeFilter] = useState('All');
  const [viewFilter] = useState('All');
  const [statusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuFor, setOpenMenuFor] = useState<string | null>(null);
  const [selected, setSelected] = useState<Apartment | null>(null);
  const [showEdit, setShowEdit] = useState(false);

  // Close any open menu on outside click or Escape
  useEffect(() => {
    const handleDocClick = () => setOpenMenuFor(null);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenuFor(null);
    };
    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Helper function for status badge colors
  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'Purchased':
        return 'bg-yellow-50 text-yellow-700 border border-yellow-200';
      case 'Pending':
        return 'bg-orange-50 text-orange-700 border border-orange-200';
      case 'Available':
        return 'bg-green-50 text-green-700 border border-green-200';
      default:
        return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      {/* Table Header with Filters */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Apartment details</h2>
        
        {/* Filters */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Type:</span>
            <button className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <span className="text-sm font-medium">{typeFilter}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">View:</span>
            <button className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <span className="text-sm font-medium">{viewFilter}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Status:</span>
            <button className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <span className="text-sm font-medium">{statusFilter}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Apartment code
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Apartment type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Apartment View
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Date listed
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Date purchased
              </th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {apartments.map((apartment) => (
              <tr key={apartment.code} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {apartment.code}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {apartment.type}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {apartment.view}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(apartment.status)}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current mr-2"></span>
                    {apartment.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {apartment.price}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {apartment.dateListed}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {apartment.datePurchased}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right relative">
                  <button
                    className="p-1 hover:bg-gray-100 rounded transition"
                    aria-label="More options"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuFor(prev => (prev === apartment.code ? null : apartment.code));
                    }}
                  >
                    <MoreHorizontal className="w-5 h-5 text-gray-400" />
                  </button>

                  {openMenuFor === apartment.code && (
                    <div
                      className="absolute right-4 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-t-lg"
                        onClick={() => {
                          navigate('/apartments/details', { state: { apartment } });
                          setOpenMenuFor(null);
                        }}
                      >
                        More details
                      </button>
                      <button
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-b-lg"
                        onClick={() => {
                          setSelected(apartment);
                          setShowEdit(true);
                          setOpenMenuFor(null);
                        }}
                      >
                        Edit details
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
        <button 
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-400 hover:text-gray-600 transition disabled:opacity-50"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>
        
        <div className="flex items-center space-x-2">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition ${
                currentPage === page
                  ? 'bg-teal-900 text-white'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              {page}
            </button>
          ))}
          <span className="text-gray-400">...</span>
          {[8, 9, 10].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition ${
                currentPage === page
                  ? 'bg-teal-900 text-white'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
        
        <button 
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === 10}
          className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition disabled:opacity-50"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      {/* Edit modal */}
      <EditDetailsModal apartment={selected || undefined} isOpen={showEdit} onClose={() => setShowEdit(false)} />
    </div>
  );
}

// Modals mounted at table level so rows can trigger them
// We mount them outside of the return above to keep code tidy

