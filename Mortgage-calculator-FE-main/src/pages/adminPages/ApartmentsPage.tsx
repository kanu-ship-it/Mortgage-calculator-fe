import AdminLayout from '../../components/adminComponents/AdminLayout';
import StatsGrid from '../../components/adminComponents/StatsCard';
import ApartmentTable from '../../components/adminComponents/ApartmentTable';
import AddApartmentModal from '../../components/adminComponents/modals/AddApartmentModal';
import { useState } from 'react';

function ApartmentsPage() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  // Stats data
  const stats = [
    { label: 'Total apartments', value: '240' },
    { label: 'Available apartments', value: '120' },
    { label: 'Pending apartments', value: '28' },
    { label: 'Purchased apartments', value: '92' },
  ];

  // Apartments data with complete details
  const apartments = [
    {
      code: 'L04-04',
      type: '2 Bedroom',
      view: 'Marina',
      status: 'Purchased',
      price: '$688,414',
      dateListed: 'Jan 12, 2024',
      datePurchased: 'Jul 21, 2025',
      description: "The apartment offers serviced and tastefully finished luxury accommodation with premium facilities and services. The apartment is fitted with smart appliances and state of the art technology; a minimalist, clean and contemporary design layout, all bedrooms en-suite with state of the art bathroom and bright modern living space unparalleled in Lagos.",
      attachments: [
        { name: "image_37922.jpeg", size: "2 MB" },
        { name: "image_37923.jpeg", size: "2 MB" },
        { name: "image_37924.jpeg", size: "2 MB" }
      ],
      buyer: {
        name: "Balogun Salami",
        email: "balogunsalami@gmail.com",
        phone: "+234 91 445 9123",
        datePurchased: "Dec 18, 2025"
      },
      milestones: [
        {
          date: "January 2026",
          milestone: "30.00%",
          milestoneAmount: "$206,524.20",
          equity: "6.00%",
          equityAmount: "$206,524.20",
          mortgage: "21.00%",
          mortgageAmount: "$206,524.20",
          status: "Paid"
        },
        {
          date: "July 2026",
          milestone: "14.00%",
          milestoneAmount: "$96,377.96",
          equity: "3.50%",
          equityAmount: "$96,377.96",
          mortgage: "16.50%",
          mortgageAmount: "$96,377.96",
          status: "Due"
        },
        {
          date: "January 2027",
          milestone: "14.00%",
          milestoneAmount: "$96,377.96",
          equity: "3.50%",
          equityAmount: "$96,377.96",
          mortgage: "16.50%",
          mortgageAmount: "$96,377.96",
          status: "Pending"
        }
      ]
    },
    {
      code: 'L07-03',
      type: '4 Bedroom',
      view: 'City',
      status: 'Pending',
      price: '$688,414',
      dateListed: 'Jan 12, 2024',
      datePurchased: '-',
      description: "Spacious 4 bedroom apartment with city views and modern amenities.",
      attachments: [
        { name: "image_001.jpeg", size: "2 MB" }
      ],
      buyer: {
        name: "N/A",
        email: "N/A",
        phone: "N/A",
        datePurchased: "N/A"
      },
      milestones: []
    },
    {
      code: 'L05-02',
      type: '5 Bedroom',
      view: 'Grand Canal',
      status: 'Available',
      price: '$988,414',
      dateListed: 'Jan 12, 2024',
      datePurchased: '-',
      description: "Luxurious 5 bedroom penthouse with canal views.",
      attachments: [
        { name: "image_002.jpeg", size: "2 MB" }
      ],
      buyer: {
        name: "N/A",
        email: "N/A",
        phone: "N/A",
        datePurchased: "N/A"
      },
      milestones: []
    },
    {
      code: 'L16-01',
      type: '4 Bedroom',
      view: 'Grand Canal',
      status: 'Purchased',
      price: '$799,386',
      dateListed: 'Jan 12, 2024',
      datePurchased: 'Feb 03, 2025',
      description: "Premium 4 bedroom apartment overlooking the Grand Canal.",
      attachments: [
        { name: "image_003.jpeg", size: "2 MB" }
      ],
      buyer: {
        name: "John Doe",
        email: "johndoe@email.com",
        phone: "+234 80 123 4567",
        datePurchased: "Feb 03, 2025"
      },
      milestones: [
        {
          date: "March 2025",
          milestone: "25.00%",
          milestoneAmount: "$199,846.50",
          equity: "5.00%",
          equityAmount: "$39,969.30",
          mortgage: "20.00%",
          mortgageAmount: "$159,877.20",
          status: "Paid"
        }
      ]
    },
    {
      code: 'L07-03',
      type: '4 Bedroom',
      view: 'City',
      status: 'Purchased',
      price: '$899,386',
      dateListed: 'Jan 12, 2024',
      datePurchased: 'Dec 09, 2025',
      description: "Modern 4 bedroom apartment with smart home features.",
      attachments: [
        { name: "image_004.jpeg", size: "2 MB" }
      ],
      buyer: {
        name: "Jane Smith",
        email: "janesmith@email.com",
        phone: "+234 90 765 4321",
        datePurchased: "Dec 09, 2025"
      },
      milestones: [
        {
          date: "January 2026",
          milestone: "30.00%",
          milestoneAmount: "$269,815.80",
          equity: "6.00%",
          equityAmount: "$53,963.16",
          mortgage: "24.00%",
          mortgageAmount: "$215,852.64",
          status: "Paid"
        }
      ]
    }
  ];

  return (
    <>
    <AdminLayout
      activeMenu="Apartments"
      pageTitle="Apartments"
      breadcrumb="Apartments"
      actionButton="Add Apartment"
      onActionClick={() => setIsAddOpen(true)}
    >
      <div className="p-8">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Apartments</h1>
          <p className="text-gray-600">
            View and track all your apartments details and their status.
          </p>
        </div>

        {/* Stats Cards */}
        <StatsGrid stats={stats} />

        {/* Apartments Table */}
        <ApartmentTable apartments={apartments} />
      </div>
    </AdminLayout>
    <AddApartmentModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
    </>
  );
}

export default ApartmentsPage;