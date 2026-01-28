import React, { useState } from "react";
import { X, Upload, Trash2 } from "lucide-react";

interface Apartment {
  code?: string;
  type?: string;
  view?: string;
  status?: string;
  price?: string;
  description?: string;
}

interface EditDetailsModalProps {
  apartment?: Apartment;
  isOpen: boolean;
  onClose: () => void;
  onSave?: (data: FormDataState) => void;
}

interface FormDataState {
  code: string;
  type: string;
  view: string;
  status: string;
  price: string;
  description: string;
  images: File[];
}

// Edit Details Modal Component
export default function EditDetailsModal({ apartment, isOpen, onClose, onSave }: Readonly<EditDetailsModalProps>) {
  // Initialize once from props; parent should remount modal when apartment changes via key
  const [formData, setFormData] = useState<FormDataState>(() => ({
    code: apartment?.code || "",
    type: apartment?.type || "",
    view: apartment?.view || "",
    status: apartment?.status || "",
    price: apartment?.price || "",
    description: apartment?.description || "",
    images: []
  }));

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({ ...prev, images: files }));
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    onClose();
  };

  const handleRemoveImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 sticky top-0 bg-white rounded-t-2xl">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Edit apartment details</h2>
            <p className="text-sm text-gray-600 mt-1">Edit all necessary apartment details</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
            title="Close modal"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Row 1: Code & Type */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                Apartment code
              </label>
              <input
                id="code"
                type="text"
                name="code"
                value={formData.code}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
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
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent appearance-none bg-white"
              >
                <option>2 Bedroom</option>
                <option>3 Bedroom</option>
                <option>1 Bedroom</option>
                <option>Studio</option>
              </select>
            </div>
          </div>

          {/* Row 2: View & Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="view" className="block text-sm font-medium text-gray-700 mb-2">
                Apartment view
              </label>
              <select
                id="view"
                name="view"
                value={formData.view}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent appearance-none bg-white"
              >
                <option>Marina</option>
                <option>City</option>
                <option>Ocean</option>
                <option>Garden</option>
              </select>
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                Apartment status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent appearance-none bg-white"
              >
                <option>Available</option>
                <option>Pending</option>
                <option>Purchased</option>
              </select>
            </div>
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
              Price
            </label>
            <input
              id="price"
              type="text"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              placeholder="$ 688,312"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Apartment description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
              placeholder="The apartment offers serviced and tastefully finished luxury accommodation..."
            />
          </div>

          {/* Attach Media Files */}
          <div>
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
              onChange={handleMediaChange}
            />

            {/* Upload Area */}
            <label
              htmlFor="media"
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center block cursor-pointer hover:border-gray-400 transition"
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm font-medium text-gray-900 mb-1">Upload image</p>
              <p className="text-xs text-gray-500 mb-2">
                Drag and drop file or <span className="text-teal-600 hover:text-teal-700 font-medium">choose file</span>
              </p>
              <p className="text-xs text-gray-400">PNG, JPEG, MP4</p>
            </label>

            {/* Image Preview Grid */}
            {formData.images.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mt-4">
                {formData.images.map((_img, idx) => (
                  <div key={`${_img.name}-${idx}`} className="relative bg-purple-50 rounded-lg p-4 border border-purple-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded">
                          JPEG
                        </div>
                        <span className="text-xs text-gray-600 truncate">image_3...</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="p-1 hover:bg-purple-100 rounded transition"
                        title="Remove image"
                      >
                        <Trash2 className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500">2 MB</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end space-x-3 sticky bottom-0 bg-white rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition font-medium"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}