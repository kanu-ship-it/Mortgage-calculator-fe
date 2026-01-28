
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Edit, Bell, Grid, Users, FileText, CreditCard } from "lucide-react";

interface Attachment {
  name: string;
  size: string;
}

interface Milestone {
  date: string;
  milestone: string;
  milestoneAmount: string;
  equity: string;
  equityAmount: string;
  mortgage: string;
  mortgageAmount: string;
  status: string;
}

interface Buyer {
  name: string;
  email: string;
  phone: string;
  datePurchased: string;
}

interface Apartment {
  code: string;
  type: string;
  view: string;
  status: string;
  price: string;
  dateListed: string;
  description: string;
  attachments: Attachment[];
  buyer: Buyer;
  milestones: Milestone[];
}

export default function MoreDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  const defaultApartment = {
    code: "L04-04",
    type: "2 Bedroom",
    view: "Marina",
    status: "Purchased",
    price: "$688,414",
    dateListed: "Oct 10, 2025",
    description:
      "The apartment offers serviced and tastefully finished luxury accommodation with premium facilities and services. The apartment is fitted with smart appliances and state of the art technology; a minimalist, clean and contemporary design layout, all bedrooms en-suite with state of the art bathroom and bright modern living space unparalleled in Lagos.",
    attachments: [
      { name: "image_37922.jpeg", size: "2 MB" },
      { name: "image_37922.jpeg", size: "2 MB" },
      { name: "image_37922.jpeg", size: "2 MB" },
    ],
    buyer: {
      name: "Balogun Salami",
      email: "balogunsalami@gmail.com",
      phone: "+234 91 445 9123",
      datePurchased: "Dec 18, 2025",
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
        status: "Paid",
      },
      {
        date: "July 2026",
        milestone: "14.00%",
        milestoneAmount: "$96,377.96",
        equity: "3.50%",
        equityAmount: "$96,377.96",
        mortgage: "16.50%",
        mortgageAmount: "$96,377.96",
        status: "Due",
      },
      {
        date: "January 2027",
        milestone: "14.00%",
        milestoneAmount: "$96,377.96",
        equity: "3.50%",
        equityAmount: "$96,377.96",
        mortgage: "16.50%",
        mortgageAmount: "$96,377.96",
        status: "Pending",
      },
      {
        date: "July 2027",
        milestone: "14.00%",
        milestoneAmount: "$96,377.96",
        equity: "3.00%",
        equityAmount: "$96,377.96",
        mortgage: "14.00%",
        mortgageAmount: "$96,377.96",
        status: "Pending",
      },
      {
        date: "January 2028",
        milestone: "14.00%",
        milestoneAmount: "$96,377.96",
        equity: "3.00%",
        equityAmount: "$96,377.96",
        mortgage: "11.00%",
        mortgageAmount: "$96,377.96",
        status: "Pending",
      },
      {
        date: "July 2028",
        milestone: "14.00%",
        milestoneAmount: "$96,377.96",
        equity: "1.00%",
        equityAmount: "$96,377.96",
        mortgage: "1.00%",
        mortgageAmount: "$96,377.96",
        status: "Pending",
      },
    ],
  };

  const apartmentData: Apartment = location.state?.apartment || defaultApartment;

  const apartment: Apartment = {
    ...apartmentData,
    description: apartmentData.description || "No description available",
    attachments: apartmentData.attachments || [],
    buyer: apartmentData.buyer || {
      name: "N/A",
      email: "N/A",
      phone: "N/A",
      datePurchased: "N/A",
    },
    milestones: apartmentData.milestones || [],
  };

  const [activeTab, setActiveTab] = useState("Apartment");

  const handleBack = () => {
    navigate("/apartments");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Paid":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-50 text-green-600">
            <span className="w-1 h-1 rounded-full bg-green-600 mr-1.5" />
            Paid
          </span>
        );
      case "Due":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-50 text-red-600">
            <span className="w-1 h-1 rounded-full bg-red-600 mr-1.5" />
            Due
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-orange-50 text-orange-600">
            <span className="w-1 h-1 rounded-full bg-orange-600 mr-1.5" />
            Pending
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-yellow-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">LV</span>
            </div>
            <span className="font-bold text-gray-800 text-lg">LOUISVILLE</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition"
          >
            <Grid className="w-5 h-5" />
            <span className="text-sm font-medium">Dashboard</span>
          </button>
          <button
            onClick={() => navigate("/apartments")}
            className="w-full flex items-center space-x-3 px-4 py-3 bg-teal-900 text-white rounded-lg transition"
          >
            <Grid className="w-5 h-5" />
            <span className="text-sm font-medium">Apartments</span>
          </button>
          <button
            onClick={() => navigate("/users")}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition"
          >
            <Users className="w-5 h-5" />
            <span className="text-sm font-medium">Users</span>
          </button>
          <button
            onClick={() => navigate("/offer-letters")}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition"
          >
            <FileText className="w-5 h-5" />
            <span className="text-sm font-medium">Offer letters</span>
          </button>
          <button
            onClick={() => navigate("/payments")}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition"
          >
            <CreditCard className="w-5 h-5" />
            <span className="text-sm font-medium">Payments</span>
          </button>
        </nav>

        {/* User Profile at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-300 rounded-full" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Voke John</p>
              <p className="text-xs text-gray-500">Finance</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-3">© 2025 Louisville, Ltd. v.0.2</p>
        </div>
      </aside>

      {/* Content Column (accounts for fixed sidebar with ml-64) */}
      <div className="ml-64 flex min-h-screen flex-col">
        {/* Sticky Header (fixed height) */}
        <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <button className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition font-medium">
              Add Apartment
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition" title="Notifications" aria-label="Notifications">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </header>

        {/* Main Row below header */}
        <div className="flex">
          {/* Main content area */}
          <main className="flex-1 p-8 max-w-4xl">
            {/* Tabs */}
            <div className="flex items-center space-x-6 border-b border-gray-200 mb-6">
              <button
                onClick={() => setActiveTab("Apartment")}
                className={`pb-3 px-1 text-sm font-medium transition border-b-2 ${
                  activeTab === "Apartment"
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Apartment
              </button>
              <button
                onClick={() => setActiveTab("Details")}
                className={`pb-3 px-1 text-sm font-medium transition border-b-2 ${
                  activeTab === "Details"
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Details
              </button>
            </div>

            {/* Apartment Details Card */}
            <section className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Apartment details</h2>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition">
                  <Edit className="w-4 h-4" />
                  <span className="text-sm font-medium">Edit</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-6">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Apartment code</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.code}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Apartment type</p>
                  <p className="text-sm font-medium text-orange-600">{apartment.type}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Apartment view</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.view}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Apartment status</p>
                  <p className="text-sm font-medium text-orange-600">{apartment.status}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Price</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.price}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Date listed</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.dateListed}</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs text-gray-400 mb-2">Apartment description</p>
                <p className="text-sm text-gray-700 leading-relaxed">{apartment.description}</p>
              </div>

              {/* Attachments */}
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-4">Attachments</h3>
                {apartment.attachments.length > 0 ? (
                  <div className="space-y-3">
                    {apartment.attachments.map((file: Attachment, idx: number) => (
                      <div
                        key={`${file.name}-${idx}`}
                        className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded">JPEG</div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{file.name}</p>
                            <p className="text-xs text-gray-500">{file.size}</p>
                          </div>
                        </div>
                        <button className="text-sm text-gray-600 hover:text-gray-900 font-medium">Preview</button>
                      </div>
                    ))}
                    <button className="text-sm text-gray-600 hover:text-gray-900 font-medium mt-2">See more</button>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No attachments available</p>
                )}
              </div>
            </section>

            {/* Buyer Details Card */}
            <section className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <h2 className="text-base font-semibold text-gray-900 mb-4">Buyer details</h2>
              <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Name</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.buyer.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Email</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.buyer.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Phone number</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.buyer.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Date purchased</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.buyer.datePurchased}</p>
                </div>
              </div>
            </section>

            {/* Buyer Milestone Payment */}
            <section className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-base font-semibold text-gray-900 mb-4">Buyer milestone payment</h2>
              {apartment.milestones.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Milestone
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Milestone Amount
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Equity
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Equity Amount
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mortgage
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mortgage Amount
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {apartment.milestones.map((milestone: Milestone) => (
                        <tr key={`${milestone.date}-${milestone.milestone}`} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{milestone.date}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{milestone.milestone}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                            {milestone.milestoneAmount}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{milestone.equity}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{milestone.equityAmount}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{milestone.mortgage}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                            {milestone.mortgageAmount}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">{getStatusBadge(milestone.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-sm text-gray-500 py-4">No milestone payment data available</p>
              )}
            </section>
          </main>

          {/* Right Sidebar - Activity - Sticky */}
          <aside className="w-80 border-l border-gray-200 bg-white p-6 sticky top-18.25 h-[calc(100vh-73px)] overflow-y-auto">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Activity</h3>
            <div className="space-y-6">
              <div className="flex space-x-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-gray-900" />
                  <div className="w-0.5 flex-1 bg-gray-200 mt-2" />
                </div>
                <div className="flex-1 pb-2">
                  <p className="text-sm font-medium text-gray-900">Apartment created</p>
                  <p className="text-xs text-gray-500 mt-0.5">By Temi</p>
                  <p className="text-xs text-gray-400 mt-1">Oct 10, 2025 - 10:30 AM</p>
                </div>
              </div>

              <div className="flex space-x-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-gray-900" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Apartment details edited</p>
                  <p className="text-xs text-gray-500 mt-0.5">By Wasu Ayinde</p>
                  <p className="text-xs text-gray-400 mt-1">Oct 11, 2025 - 09:00 AM</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
