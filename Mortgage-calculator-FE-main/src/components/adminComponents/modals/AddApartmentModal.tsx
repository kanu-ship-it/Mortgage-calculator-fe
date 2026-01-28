
import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';

interface ApartmentFormData {
  code: string;
  type: string;
  view: string;
  status: string;
  price: string;
  description: string;
}

interface AddApartmentModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

export default function AddApartmentModal({ isOpen, onClose }: AddApartmentModalProps) {
  const [formData, setFormData] = useState<ApartmentFormData>({
    code: '',
    type: '',
    view: '',
    status: '',
    price: '',
    description: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-transparent bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Add apartment</h2>
              <p className="text-sm text-gray-500 mt-1">Add all details of available apartments</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
              title="Close modal"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6">
            {/* Row 1: Apartment Code & Type */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                  Apartment code
                </label>
                <input
                  id="code"
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="Enter apartment code"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-900 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                  Apartment type
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  aria-label="Apartment type"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-900 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">Select apartment type</option>
                  <option value="2 Bedroom">2 Bedroom</option>
                  <option value="3 Bedroom">3 Bedroom</option>
                  <option value="4 Bedroom">4 Bedroom</option>
                  <option value="5 Bedroom">5 Bedroom</option>
                </select>
              </div>
            </div>

            {/* Row 2: Apartment View & Status */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="view" className="block text-sm font-medium text-gray-700 mb-2">
                  Apartment view
                </label>
                <select
                  id="view"
                  name="view"
                  value={formData.view}
                  onChange={handleChange}
                  aria-label="Apartment view"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-900 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">Select apartment view</option>
                  <option value="Marina">Marina</option>
                  <option value="City">City</option>
                  <option value="Grand Canal">Grand Canal</option>
                  <option value="Ocean View">Ocean View</option>
                </select>
              </div>
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  aria-label="Status"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-900 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">Select status</option>
                  <option value="Available">Available</option>
                  <option value="Pending">Pending</option>
                  <option value="Purchased">Purchased</option>
                </select>
              </div>
            </div>

            {/* Row 3: Price */}
            <div className="mb-4">
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                Price
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                <input
                  id="price"
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder=""
                  className="w-full pl-8 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-900 focus:border-transparent"
                />
              </div>
            </div>

            {/* Row 4: Description */}
            <div className="mb-4">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Apartment description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter apartment description"
                rows={4}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-900 focus:border-transparent resize-none"
              />
            </div>

            {/* Row 5: File Upload */}
            <div className="mb-6">
              <label htmlFor="media" className="block text-sm font-medium text-gray-700 mb-2">
                Attach media files
              </label>
              <input
                id="media"
                name="media"
                type="file"
                multiple
                accept="image/png,image/jpeg,video/mp4"
                className="sr-only"
              />
              <label
                htmlFor="media"
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition block cursor-pointer"
              >
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                <p className="text-sm font-medium text-gray-900 mb-1">Upload image</p>
                <p className="text-sm text-gray-500 mb-1">
                  Drag and drop file or <span className="text-teal-900 hover:underline">choose file</span>
                </p>
                <p className="text-xs text-gray-400">PNG, JPEG, MP4</p>
              </label>
            </div>

            {/* Buttons */}
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-teal-900 text-white rounded-lg font-medium hover:bg-teal-800 transition"
              >
                Add Apartment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}