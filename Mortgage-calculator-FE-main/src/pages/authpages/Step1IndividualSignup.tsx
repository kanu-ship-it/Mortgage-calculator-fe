import React, { useState, useCallback } from 'react';
import { Eye, EyeOff, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useIndividualStore } from '../../store/individualStore';
import { createFormData, getFieldError, hasErrors } from '../../lib/validation';
import { FILE_FIELDS } from '../../lib/signupConfig';

const Step1IndividualSignup: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { formData, currentStep, errors, setForm, setStep, setErrors, clearErrors, reset } = useIndividualStore();

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    setForm({ [name]: type === 'checkbox' ? checked : value });
    
    // Clear field error on change
    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  }, [setForm, errors, setErrors]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, key: keyof typeof formData) => {
    const file = e.target.files ? e.target.files[0] : null;
    setForm({ [key]: file });
  }, [setForm]);

  const handleBack = useCallback(() => {
    if (currentStep === 1) {
      navigate(-1);
      return;
    }
    setStep(currentStep - 1);
    clearErrors();
  }, [currentStep, navigate, setStep, clearErrors]);

  const validateCurrentStep = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      // Validate step 1 fields only
      if (!formData.firstName?.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName?.trim()) newErrors.lastName = 'Last name is required';
      if (!formData.userEmail?.trim()) {
        newErrors.userEmail = 'User email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.userEmail)) {
        newErrors.userEmail = 'Invalid email format';
      }
      if (!formData.confirmEmail?.trim()) {
        newErrors.confirmEmail = 'Please confirm your email';
      } else if (formData.userEmail !== formData.confirmEmail) {
        newErrors.confirmEmail = 'Emails do not match';
      }
      if (!formData.dateOfBirth?.trim()) newErrors.dateOfBirth = 'Date of birth is required';
      if (!formData.gender) newErrors.gender = 'Gender is required';
      if (!formData.houseAddress?.trim()) newErrors.houseAddress = 'House address is required';
      if (!formData.phoneNumber?.trim()) newErrors.phoneNumber = 'Phone number is required';
      if (!formData.password?.trim()) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters';
      }
      if (!formData.confirmPassword?.trim()) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      if (!formData.referral?.trim()) newErrors.referral = 'Referral is required';
    };

    if (currentStep === 2) {
      // Validate step 2 fields only
      if (!formData.companyName?.trim()) newErrors.companyName = 'Company name is required';
      if (!formData.industry?.trim()) newErrors.industry = 'Industry is required';
      if (!formData.sourceOfFunds?.trim()) newErrors.sourceOfFunds = 'Source of funds is required';
      if (!formData.privacyPolicy) newErrors.privacyPolicy = 'You must accept the privacy policy';
      if (!formData.termsCondition) newErrors.termsCondition = 'You must accept the terms and conditions';
      if (!formData.cookiePolicy) newErrors.cookiePolicy = 'You must accept the cookie policy';
    };
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }
    
    clearErrors();
    return true;
  }, [currentStep, formData, setErrors, clearErrors]);

  const handleNext = useCallback(() => {
    if (!validateCurrentStep()) {
      return;
    }
    clearErrors(); // Clear any existing errors before moving to next step
    setStep(Math.min(2, currentStep + 1));
  }, [validateCurrentStep, currentStep, setStep, clearErrors]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields from both steps
    const allErrors: Record<string, string> = {};
    
    // Step 1 validation
    if (!formData.firstName?.trim()) allErrors.firstName = 'First name is required';
    if (!formData.lastName?.trim()) allErrors.lastName = 'Last name is required';
    if (!formData.userEmail?.trim()) {
      allErrors.userEmail = 'User email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.userEmail)) {
      allErrors.userEmail = 'Invalid email format';
    }
    if (!formData.confirmEmail?.trim()) {
      allErrors.confirmEmail = 'Please confirm your email';
    } else if (formData.userEmail !== formData.confirmEmail) {
      allErrors.confirmEmail = 'Emails do not match';
    }
    if (!formData.dateOfBirth?.trim()) allErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.gender) allErrors.gender = 'Gender is required';
    if (!formData.houseAddress?.trim()) allErrors.houseAddress = 'House address is required';
    if (!formData.phoneNumber?.trim()) allErrors.phoneNumber = 'Phone number is required';
    if (!formData.password?.trim()) {
      allErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      allErrors.password = 'Password must be at least 8 characters';
    }
    if (!formData.confirmPassword?.trim()) {
      allErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      allErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.referral?.trim()) allErrors.referral = 'Referral is required';
    
    // Step 2 validation
    if (!formData.companyName?.trim()) allErrors.companyName = 'Company name is required';
    if (!formData.industry?.trim()) allErrors.industry = 'Industry is required';
    if (!formData.sourceOfFunds?.trim()) allErrors.sourceOfFunds = 'Source of funds is required';
    if (!formData.privacyPolicy) allErrors.privacyPolicy = 'You must accept the privacy policy';
    if (!formData.termsCondition) allErrors.termsCondition = 'You must accept the terms and conditions';
    if (!formData.cookiePolicy) allErrors.cookiePolicy = 'You must accept the cookie policy';
    
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      // Go back to first step if there are any step 1 errors
      const step1Fields = ['firstName', 'lastName', 'userEmail', 'confirmEmail', 'dateOfBirth', 'gender', 'houseAddress', 'phoneNumber', 'password', 'confirmPassword', 'referral'];
      const hasStep1Errors = step1Fields.some(field => allErrors[field]);
      if (hasStep1Errors && currentStep !== 1) {
        setStep(1);
      }
      return;
    }
    
    // Create FormData for file upload
    const submissionData = createFormData(formData as unknown as Record<string, unknown>, FILE_FIELDS.individual);
    
    // TODO: Replace with actual API call
    console.log('Individual signup payload', Object.fromEntries(submissionData));
    
    reset();
    navigate('/');
  }, [formData, currentStep, setErrors, setStep, reset, navigate]);

  return (
    <div className="max-w-4xl mx-auto px-8 py-16">
      <div className="mb-8">
        <h2 className="text-xl font-normal mb-2">{currentStep === 1 ? 'Personal Data' : 'Verification Details'}</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm">{currentStep}/2</span>
          <div className="flex-1 h-1 bg-gray-200">
            <div className={`h-full ${currentStep === 1 ? 'w-1/2' : 'w-full'} bg-[#8b6f47]`}></div>
          </div>
        </div>
      </div>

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

      <form onSubmit={handleSubmit} className="space-y-8">
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm mb-2">First Name <span className="text-red-500">*</span></label>
                <input id="firstName" type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First name" aria-label="First Name" className={`w-full border-b ${getFieldError(errors, 'firstName') ? 'border-red-500' : 'border-gray-300'} bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none`} />
                {getFieldError(errors, 'firstName') && <p className="text-xs text-red-500 mt-1">{getFieldError(errors, 'firstName')}</p>}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm mb-2">Last Name <span className="text-red-500">*</span></label>
                <input id="lastName" type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Last name" aria-label="Last Name" className={`w-full border-b ${getFieldError(errors, 'lastName') ? 'border-red-500' : 'border-gray-300'} bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none`} />
                {getFieldError(errors, 'lastName') && <p className="text-xs text-red-500 mt-1">{getFieldError(errors, 'lastName')}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="userEmail" className="block text-sm mb-2">User Email <span className="text-red-500">*</span></label>
              <input id="userEmail" type="email" name="userEmail" value={formData.userEmail} onChange={handleInputChange} placeholder="you@example.com" aria-label="User Email" className={`w-full border-b ${getFieldError(errors, 'userEmail') ? 'border-red-500' : 'border-gray-300'} bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none`} />
              {getFieldError(errors, 'userEmail') && <p className="text-xs text-red-500 mt-1">{getFieldError(errors, 'userEmail')}</p>}
            </div>

            <div>
              <label htmlFor="confirmEmail" className="block text-sm mb-2">Confirm User Email <span className="text-red-500">*</span></label>
              <input id="confirmEmail" type="email" name="confirmEmail" value={formData.confirmEmail} onChange={handleInputChange} placeholder="Confirm your email" aria-label="Confirm User Email" className={`w-full border-b ${getFieldError(errors, 'confirmEmail') ? 'border-red-500' : 'border-gray-300'} bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none`} />
              {getFieldError(errors, 'confirmEmail') && <p className="text-xs text-red-500 mt-1">{getFieldError(errors, 'confirmEmail')}</p>}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="dateOfBirth" className="block text-sm mb-2">Date of Birth <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input id="dateOfBirth" type="text" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleInputChange} placeholder="DD/MM/YYYY" aria-label="Date of Birth" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" />
                  <Calendar className="absolute right-0 top-2 w-5 h-5 text-gray-400" />
                </div>
              </div>
              <div>
                <label htmlFor="gender" className="block text-sm mb-2">Gender <span className="text-red-500">*</span></label>
                <select id="gender" name="gender" value={formData.gender} onChange={handleInputChange} title="Select your gender" aria-label="Gender" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none appearance-none">
                  <option value="">Select your gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="houseAddress" className="block text-sm mb-2">House Address <span className="text-red-500">*</span></label>
              <input id="houseAddress" type="text" name="houseAddress" value={formData.houseAddress} onChange={handleInputChange} placeholder="Your house address" aria-label="House Address" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="phoneNumber" className="block text-sm mb-2">Phone Number <span className="text-red-500">*</span></label>
                <div className="flex items-center border-b border-gray-300 py-2">
                  <div className="flex items-center gap-2 pr-3 border-r border-gray-300">
                    <span className="text-xl">🇺🇸</span>
                    <span className="text-sm">+1</span>
                  </div>
                  <input id="phoneNumber" type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} placeholder="201-555-0123" aria-label="Phone Number" className="flex-1 bg-transparent pl-3 focus:outline-none" />
                </div>
              </div>
              <div>
                <label htmlFor="alternativeEmail" className="block text-sm mb-2">Alternative Email</label>
                <input id="alternativeEmail" type="email" name="alternativeEmail" value={formData.alternativeEmail} onChange={handleInputChange} placeholder="Alternate email" aria-label="Alternative Email" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="password" className="block text-sm mb-2">Password <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input id="password" type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleInputChange} placeholder="enter a password" aria-label="Password" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" />
                  <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-0 top-2">{showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}</button>
                </div>
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-sm mb-2">Confirm Password <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input id="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} placeholder="enter your password again" aria-label="Confirm Password" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" />
                  <button type="button" onClick={() => setShowConfirmPassword((prev) => !prev)} className="absolute right-0 top-2">{showConfirmPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}</button>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="referral" className="block text-sm mb-2">Who referred you to the project? <span className="text-red-500">*</span></label>
              <input id="referral" type="text" name="referral" value={formData.referral} onChange={handleInputChange} placeholder="Who referred you?" aria-label="Referral" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-normal mb-4">Employment Details</h3>
              <div className="space-y-6">
                <div>
                  <label htmlFor="companyName" className="block text-sm mb-2">Name of Company or Business <span className="text-red-500">*</span></label>
                  <input id="companyName" type="text" name="companyName" value={formData.companyName} onChange={handleInputChange} placeholder="Company or business name" aria-label="Company or Business Name" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
                </div>
                <div>
                  <label htmlFor="industry" className="block text-sm mb-2">What industry does the company operate? <span className="text-red-500">*</span></label>
                  <input id="industry" type="text" name="industry" value={formData.industry} onChange={handleInputChange} placeholder="Industry (e.g., Real Estate)" aria-label="Industry" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-normal mb-4">Documentation/KYC</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label htmlFor="idDocument" className="block text-sm mb-2">Name of Company or Business <span className="text-red-500">*</span></label>
                  <div className="flex items-center">
                    <label htmlFor="idDocument" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                      <input id="idDocument" type="file" onChange={(e) => handleFileChange(e, 'idDocument')} className="hidden" aria-label="Name of Company or Business document" />
                    </label>
                    <span className="ml-4 text-sm text-gray-600">{formData.idDocument ? formData.idDocument.name : 'No file chosen'}</span>
                  </div>
                </div>
                <div>
                  <label htmlFor="passportPhoto" className="block text-sm mb-2">Passport Photograph <span className="text-red-500">*</span></label>
                  <div className="flex items-center">
                    <label htmlFor="passportPhoto" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                      <input id="passportPhoto" type="file" onChange={(e) => handleFileChange(e, 'passportPhoto')} className="hidden" aria-label="Passport Photograph" />
                    </label>
                    <span className="ml-4 text-sm text-gray-600">{formData.passportPhoto ? formData.passportPhoto.name : 'No file chosen'}</span>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <label htmlFor="sourceOfFunds" className="block text-sm mb-2">Source of Funds <span className="text-red-500">*</span></label>
                <input id="sourceOfFunds" type="text" name="sourceOfFunds" value={formData.sourceOfFunds} onChange={handleInputChange} aria-label="Source of Funds" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
              </div>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded">
              <p className="text-sm text-gray-600 mb-4">Please read all website policies. Only accept the terms when you are fully satisfied with all conditions.</p>
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" name="privacyPolicy" checked={formData.privacyPolicy} onChange={handleInputChange} className="mt-1 w-4 h-4 accent-[#8b6f47]" />
                  <span className="text-sm flex items-center gap-2"><span className="text-gray-400">ⓘ</span>I accept the Privacy Policy</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" name="termsCondition" checked={formData.termsCondition} onChange={handleInputChange} className="mt-1 w-4 h-4 accent-[#8b6f47]" />
                  <span className="text-sm flex items-center gap-2"><span className="text-gray-400">ⓘ</span>I accept the Terms and Condition</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" name="cookiePolicy" checked={formData.cookiePolicy} onChange={handleInputChange} className="mt-1 w-4 h-4 accent-[#8b6f47]" />
                  <span className="text-sm flex items-center gap-2"><span className="text-gray-400">ⓘ</span>I accept the Cookie Policy</span>
                </label>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-4">
          <button type="button" onClick={handleBack} className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-8 py-3 flex items-center gap-2 transition">
            <span>←</span>
            Back
          </button>
          {currentStep === 1 ? (
            <button type="button" onClick={handleNext} className="bg-[#8b6f47] hover:bg-[#6d5838] text-white px-12 py-3 flex items-center gap-2 transition">
              Next
              <span>→</span>
            </button>
          ) : (
            <button type="submit" className="bg-[#8b6f47] hover:bg-[#6d5838] text-white px-12 py-3 flex items-center gap-2 transition">
              Finish
              <span>→</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default Step1IndividualSignup;