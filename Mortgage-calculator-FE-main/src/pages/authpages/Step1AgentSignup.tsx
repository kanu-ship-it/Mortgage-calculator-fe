import React, { useState, useCallback } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAgentStore } from '../../store/agentStore';
import { agentSchema } from '../../schemas/agent';
import { validateForm, getFieldError, hasErrors } from '../../lib/validation';
import { submitAgentSignupFD } from '../../lib/api';
import type { AgentFormData } from '../../types/agent';

const Step1AgentSignup: React.FC = () => {
  const navigate = useNavigate();
  const { formData, errors, setForm, setErrors, reset } = useAgentStore();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    setForm({ [name]: type === 'checkbox' ? checked : value } as Partial<AgentFormData>);
    
    // Clear field error on change
    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  }, [setForm, errors, setErrors]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, key: keyof AgentFormData) => {
    const file = e.target.files ? e.target.files[0] : null;
    setForm({ [key]: file } as Partial<AgentFormData>);
  }, [setForm]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Validate form
      const validationData = {
        fullName: formData.fullName,
        businessName: formData.businessName,
        isRegistered: formData.isRegistered,
        registrationNumber: formData.registrationNumber,
        apartmentsSold: formData.apartmentsSold,
        highestValue: formData.highestValue,
        phoneNumber: formData.phoneNumber,
        officialEmail: formData.officialEmail,
        confirmOfficialEmail: formData.confirmOfficialEmail,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        sourceOfFunds: formData.sourceOfFunds,
        coOwnerSourceOfFunds: formData.coOwnerSourceOfFunds,
        privacyPolicy: formData.privacyPolicy ? 'true' : 'false',
        termsCondition: formData.termsCondition ? 'true' : 'false',
        cookiePolicy: formData.cookiePolicy ? 'true' : 'false'
      };

      const { success, errors: validationErrors } = validateForm(agentSchema, validationData);
      
      if (!success) {
        setErrors(validationErrors);
        return;
      }

      const fd = new FormData();
      fd.append('fullName', formData.fullName);
      fd.append('businessName', formData.businessName);
      fd.append('isRegistered', formData.isRegistered);
      fd.append('registrationNumber', formData.registrationNumber);
      fd.append('apartmentsSold', formData.apartmentsSold);
      fd.append('highestValue', formData.highestValue);
      fd.append('phoneNumber', formData.phoneNumber);
      fd.append('officialEmail', formData.officialEmail);
      fd.append('confirmOfficialEmail', formData.confirmOfficialEmail);
      fd.append('password', formData.password);
      fd.append('confirmPassword', formData.confirmPassword);
      fd.append('sourceOfFunds', formData.sourceOfFunds);
      fd.append('coOwnerSourceOfFunds', formData.coOwnerSourceOfFunds);
      fd.append('privacyPolicy', String(formData.privacyPolicy));
      fd.append('termsCondition', String(formData.termsCondition));
      fd.append('cookiePolicy', String(formData.cookiePolicy));
      if (formData.idDocument) fd.append('idDocument', formData.idDocument);
      if (formData.passportPhoto) fd.append('passportPhoto', formData.passportPhoto);
      if (formData.coOwnerIdDocument) fd.append('coOwnerIdDocument', formData.coOwnerIdDocument);
      if (formData.coOwnerPassportPhoto) fd.append('coOwnerPassportPhoto', formData.coOwnerPassportPhoto);

      await submitAgentSignupFD(fd);
      reset();
      navigate('/');
    } catch (err) {
      console.error('Agent signup failed', err);
      setErrors({ general: 'Failed to submit signup. Please check your entries and try again.' });
    }
  }, [formData, setErrors, reset, navigate]);

  return (
    <div className="max-w-5xl mx-auto px-8 py-16">
      <h2 className="text-xl font-normal mb-8">Agent Signup</h2>

      {hasErrors(errors) && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded">
          <p className="text-sm text-red-600 font-medium mb-2">Please fix the following errors:</p>
          <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
            {Object.entries(errors).map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-10">
        <section className="grid grid-cols-2 gap-6">
          <div>
            <label htmlFor="fullName" className="block text-sm mb-2">Full Name <span className="text-red-500">*</span></label>
            <input id="fullName" name="fullName" value={formData.fullName} onChange={handleInputChange} className={`w-full border-b ${getFieldError(errors, 'fullName') ? 'border-red-500' : 'border-gray-300'} bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none`} placeholder="Jane Doe" />
            {getFieldError(errors, 'fullName') && <p className="text-xs text-red-500 mt-1">{getFieldError(errors, 'fullName')}</p>}
          </div>
          <div>
            <label htmlFor="phoneNumber" className="block text-sm mb-2">Phone Number <span className="text-red-500">*</span></label>
            <input id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className={`w-full border-b ${getFieldError(errors, 'phoneNumber') ? 'border-red-500' : 'border-gray-300'} bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none`} placeholder="201-555-0123" />
            {getFieldError(errors, 'phoneNumber') && <p className="text-xs text-red-500 mt-1">{getFieldError(errors, 'phoneNumber')}</p>}
          </div>
          <div>
            <label htmlFor="officialEmail" className="block text-sm mb-2">Official Email <span className="text-red-500">*</span></label>
            <input id="officialEmail" name="officialEmail" type="email" value={formData.officialEmail} onChange={handleInputChange} className={`w-full border-b ${getFieldError(errors, 'officialEmail') ? 'border-red-500' : 'border-gray-300'} bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none`} placeholder="you@example.com" />
            {getFieldError(errors, 'officialEmail') && <p className="text-xs text-red-500 mt-1">{getFieldError(errors, 'officialEmail')}</p>}
          </div>
          <div>
            <label htmlFor="confirmOfficialEmail" className="block text-sm mb-2">Confirm Official Email <span className="text-red-500">*</span></label>
            <input id="confirmOfficialEmail" name="confirmOfficialEmail" type="email" value={formData.confirmOfficialEmail} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" placeholder="you@example.com" />
          </div>
        </section>

        <section className="grid grid-cols-2 gap-6">
          <div>
            <label htmlFor="businessName" className="block text-sm mb-2">Business Name</label>
            <input id="businessName" name="businessName" value={formData.businessName} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" placeholder="Company or brand" />
          </div>
          <div>
            <label htmlFor="isRegistered" className="block text-sm mb-2">Are you registered?</label>
            <input id="isRegistered" name="isRegistered" value={formData.isRegistered} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" placeholder="Yes/No" />
          </div>
          <div>
            <label htmlFor="registrationNumber" className="block text-sm mb-2">Registration Number</label>
            <input id="registrationNumber" name="registrationNumber" value={formData.registrationNumber} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" placeholder="If registered" />
          </div>
          <div>
            <label htmlFor="apartmentsSold" className="block text-sm mb-2">Apartments Sold</label>
            <input id="apartmentsSold" name="apartmentsSold" value={formData.apartmentsSold} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" placeholder="e.g., 5" />
          </div>
          <div>
            <label htmlFor="highestValue" className="block text-sm mb-2">Highest Property Value Sold</label>
            <input id="highestValue" name="highestValue" value={formData.highestValue} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" placeholder="$500,000" />
          </div>
        </section>

        <section className="grid grid-cols-2 gap-6">
          <div>
            <label htmlFor="password" className="block text-sm mb-2">Create password <span className="text-red-500">*</span></label>
            <div className="relative">
              <input id="password" name="password" type={showPassword ? 'text' : 'password'} value={formData.password} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 pr-8 focus:border-[#8b6f47] focus:outline-none" placeholder="Enter password" />
              <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-0 top-2">{showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}</button>
            </div>
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm mb-2">Confirm password <span className="text-red-500">*</span></label>
            <div className="relative">
              <input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} value={formData.confirmPassword} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 pr-8 focus:border-[#8b6f47] focus:outline-none" placeholder="Re-enter password" />
              <button type="button" onClick={() => setShowConfirmPassword((v) => !v)} className="absolute right-0 top-2">{showConfirmPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}</button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-2">ID Document</label>
            <div className="flex items-center">
              <label htmlFor="idDocument" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                <input id="idDocument" type="file" className="hidden" onChange={(e) => handleFileChange(e, 'idDocument')} />
              </label>
              <span className="ml-4 text-sm text-gray-600">{formData.idDocument ? formData.idDocument.name : 'No file chosen'}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2">Passport Photo</label>
            <div className="flex items-center">
              <label htmlFor="passportPhoto" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                <input id="passportPhoto" type="file" className="hidden" onChange={(e) => handleFileChange(e, 'passportPhoto')} />
              </label>
              <span className="ml-4 text-sm text-gray-600">{formData.passportPhoto ? formData.passportPhoto.name : 'No file chosen'}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2">Source of Funds</label>
            <input id="sourceOfFunds" name="sourceOfFunds" value={formData.sourceOfFunds} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" placeholder="Describe source" />
          </div>
        </section>

        <section className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-2">Co-owner ID Document</label>
            <div className="flex items-center">
              <label htmlFor="coOwnerIdDocument" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                <input id="coOwnerIdDocument" type="file" className="hidden" onChange={(e) => handleFileChange(e, 'coOwnerIdDocument')} />
              </label>
              <span className="ml-4 text-sm text-gray-600">{formData.coOwnerIdDocument ? formData.coOwnerIdDocument.name : 'No file chosen'}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2">Co-owner Passport Photo</label>
            <div className="flex items-center">
              <label htmlFor="coOwnerPassportPhoto" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                <input id="coOwnerPassportPhoto" type="file" className="hidden" onChange={(e) => handleFileChange(e, 'coOwnerPassportPhoto')} />
              </label>
              <span className="ml-4 text-sm text-gray-600">{formData.coOwnerPassportPhoto ? formData.coOwnerPassportPhoto.name : 'No file chosen'}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2">Co-owner Source of Funds</label>
            <input id="coOwnerSourceOfFunds" name="coOwnerSourceOfFunds" value={formData.coOwnerSourceOfFunds} onChange={handleInputChange} className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" placeholder="Describe co-owner source" />
          </div>
        </section>

        <section className="bg-transparent border border-gray-200 p-6 rounded space-y-3">
          <p className="text-sm text-gray-600">Please read all website policies. Only accept the terms when you are satisfied with the conditions.</p>
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" name="privacyPolicy" checked={formData.privacyPolicy} onChange={handleInputChange} className="mt-1 w-4 h-4 accent-[#8b6f47]" />
            <span className="text-sm flex items-center gap-2"><span className="text-gray-400">(i)</span>I accept the Privacy Policy</span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" name="termsCondition" checked={formData.termsCondition} onChange={handleInputChange} className="mt-1 w-4 h-4 accent-[#8b6f47]" />
            <span className="text-sm flex items-center gap-2"><span className="text-gray-400">(i)</span>I accept the Terms and Condition</span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" name="cookiePolicy" checked={formData.cookiePolicy} onChange={handleInputChange} className="mt-1 w-4 h-4 accent-[#8b6f47]" />
            <span className="text-sm flex items-center gap-2"><span className="text-gray-400">(i)</span>I accept the Cookie Policy</span>
          </label>
        </section>

        <div className="flex justify-end pt-4">
          <button type="button" onClick={() => navigate(-1)} className="mr-4 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3">Back</button>
          <button type="submit" className="bg-[#8b6f47] hover:bg-[#6d5838] text-white px-12 py-3 flex items-center gap-2 transition">Finish <span>&gt;</span></button>
        </div>
      </form>
    </div>
  );
};

export default Step1AgentSignup;