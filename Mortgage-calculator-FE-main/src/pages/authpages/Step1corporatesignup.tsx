import React, { useState, useCallback } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCorporateStore } from '../../store/corporateStore';
import { corporateSchema } from '../../schemas/corporate';
import { validateForm, hasErrors } from '../../lib/validation';
import { submitCorporateSignupFD } from '../../lib/api';

const Step1corporatesignup: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { formData, currentStep, errors, setForm, setStep, setErrors, clearErrors, reset } = useCorporateStore();

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof typeof formData) => {
    const file = e.target.files ? e.target.files[0] : null;
    setForm({ [fieldName]: file });
  }, [setForm]);

  const validateCurrentStep = useCallback((): boolean => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.companyName?.trim()) newErrors.companyName = 'Company name is required';
      if (!formData.registeredNumber?.trim()) newErrors.registeredNumber = 'RC number is required';
      if (!formData.registeredAddress?.trim()) newErrors.registeredAddress = 'Registered address is required';
      if (!formData.industry?.trim()) newErrors.industry = 'Industry is required';
      if (!formData.idDocument) newErrors.idDocument = 'Certificate of registration is required';
    }

    if (currentStep === 2) {
      if (!formData.contactFullName?.trim()) newErrors.contactFullName = 'Full name is required';
      if (!formData.designation?.trim()) newErrors.designation = 'Designation is required';
      if (!formData.yearsInEmployment?.toString().trim()) newErrors.yearsInEmployment = 'Years in employment is required';
      if (!formData.officialPhoneNumber?.trim()) {
        newErrors.officialPhoneNumber = 'Official phone number is required';
      } else if (formData.officialPhoneNumber.replaceAll(/\D/g, '').length < 6) {
        newErrors.officialPhoneNumber = 'Phone number must be at least 6 digits';
      }
      if (!formData.officialEmail?.trim()) {
        newErrors.officialEmail = 'Official email is required';
      } else if (!emailPattern.test(formData.officialEmail)) {
        newErrors.officialEmail = 'Invalid email address';
      }
      if (!formData.confirmEmail?.trim()) {
        newErrors.confirmEmail = 'Please confirm official email';
      } else if (!emailPattern.test(formData.confirmEmail)) {
        newErrors.confirmEmail = 'Invalid email address';
      } else if (formData.officialEmail !== formData.confirmEmail) {
        newErrors.confirmEmail = 'Emails do not match';
      }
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
    }

    if (currentStep === 3) {
      if (!formData.passportPhoto) newErrors.passportPhoto = 'Passport photograph is required';
      if (!formData.meansOfId) newErrors.meansOfId = 'Means of identification is required';
      if (!formData.sourceOfFunds?.trim()) newErrors.sourceOfFunds = 'Source of funds is required';
      if (!formData.privacyPolicy) newErrors.privacyPolicy = 'You must accept the privacy policy';
      if (!formData.termsCondition) newErrors.termsCondition = 'You must accept the terms and conditions';
      if (!formData.cookiePolicy) newErrors.cookiePolicy = 'You must accept the cookie policy';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }
    clearErrors();
    return true;
  }, [currentStep, formData, setErrors, clearErrors]);

  const handleNext = useCallback(() => {
    if (!validateCurrentStep()) return;
    clearErrors();
    setStep(Math.min(3, currentStep + 1));
  }, [validateCurrentStep, currentStep, setStep, clearErrors]);

  const handleBack = useCallback(() => {
    if (currentStep > 1) {
      setStep(currentStep - 1);
      clearErrors();
    } else {
      navigate(-1);
    }
  }, [currentStep, setStep, clearErrors, navigate]);

  const handleFinish = useCallback(async () => {
    try {
      // Validate entire form
      const validationData = {
        companyName: formData.companyName,
        registeredNumber: formData.registeredNumber,
        registeredAddress: formData.registeredAddress,
        industry: formData.industry,
        contactFullName: formData.contactFullName,
        designation: formData.designation,
        yearsInEmployment: formData.yearsInEmployment,
        officialPhoneNumber: formData.officialPhoneNumber,
        officialEmail: formData.officialEmail,
        confirmEmail: formData.confirmEmail,
        alternateOfficialEmail: formData.alternateOfficialEmail,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        sourceOfFunds: formData.sourceOfFunds,
        privacyPolicy: formData.privacyPolicy ? 'true' : 'false',
        termsCondition: formData.termsCondition ? 'true' : 'false',
        cookiePolicy: formData.cookiePolicy ? 'true' : 'false'
      };

      const { success, errors: validationErrors } = validateForm(corporateSchema, validationData);
      
      if (!success) {
        setErrors(validationErrors);
        // Optionally navigate to the earliest step with errors
        const step1Fields = ['companyName','registeredNumber','registeredAddress','industry','idDocument'];
        const step2Fields = ['contactFullName','designation','yearsInEmployment','officialPhoneNumber','officialEmail','confirmEmail','password','confirmPassword'];
        const step3Fields = ['passportPhoto','meansOfId','sourceOfFunds','privacyPolicy','termsCondition','cookiePolicy'];
        const hasStep1 = step1Fields.some(f => validationErrors[f]);
        const hasStep2 = step2Fields.some(f => validationErrors[f]);
        const hasStep3 = step3Fields.some(f => validationErrors[f]);
        if (hasStep1) setStep(1);
        else if (hasStep2) setStep(2);
        else if (hasStep3) setStep(3);
        return;
      }

      const fd = new FormData();
      fd.append('companyName', formData.companyName);
      fd.append('registeredNumber', formData.registeredNumber);
      fd.append('registeredAddress', formData.registeredAddress);
      fd.append('industry', formData.industry);
      fd.append('contactFullName', formData.contactFullName);
      fd.append('designation', formData.designation);
      fd.append('yearsInEmployment', formData.yearsInEmployment);
      fd.append('officialPhoneNumber', formData.officialPhoneNumber);
      fd.append('officialEmail', formData.officialEmail);
      fd.append('confirmEmail', formData.confirmEmail);
      fd.append('alternateOfficialEmail', formData.alternateOfficialEmail);
      fd.append('password', formData.password);
      if (formData.passportPhoto) fd.append('passportPhoto', formData.passportPhoto);
      if (formData.idDocument) fd.append('meansOfId', formData.idDocument);
      fd.append('sourceOfFunds', formData.sourceOfFunds);
      fd.append('privacyPolicy', String(formData.privacyPolicy));
      fd.append('termsCondition', String(formData.termsCondition));
      fd.append('cookiePolicy', String(formData.cookiePolicy));

      await submitCorporateSignupFD(fd);
      reset();
      navigate('/');
    } catch (err) {
      console.error('Corporate signup error', err);
      setErrors({ general: 'Failed to submit signup. Please try again.' });
    }
  }, [formData, setErrors, setStep, reset, navigate]);

  let title = 'Documentation/KYC';
  if (currentStep === 1) {
    title = 'Company Data';
  } else if (currentStep === 2) {
    title = "Contact Person's Data";
  }

  let progressWidth = 'w-full';
  if (currentStep === 1) {
    progressWidth = 'w-1/3';
  } else if (currentStep === 2) {
    progressWidth = 'w-2/3';
  }

  return (
    <div className="max-w-4xl mx-auto px-8 py-16">
      <div className="mb-8">
        <h2 className="text-xl font-normal mb-2">{title}</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm">{currentStep}/3</span>
          <div className="flex-1 h-1 bg-gray-200">
            <div className={`h-full ${progressWidth} bg-[#8b6f47]`} />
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

      {currentStep === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="companyName" className="block text-sm mb-2">Company name <span className="text-red-500">*</span></label>
              <input id="companyName" type="text" name="companyName" value={formData.companyName} onChange={handleInputChange} placeholder="Enter company name" aria-label="Company Name" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
            <div>
              <label htmlFor="registeredNumber" className="block text-sm mb-2">Registered Company (RC) Number <span className="text-red-500">*</span></label>
              <input id="registeredNumber" type="text" name="registeredNumber" value={formData.registeredNumber} onChange={handleInputChange} placeholder="RC number" aria-label="Registered Company Number" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
          </div>

          <div>
            <label htmlFor="registeredAddress" className="block text-sm mb-2">Registered Company Address <span className="text-red-500">*</span></label>
            <input id="registeredAddress" type="text" name="registeredAddress" value={formData.registeredAddress} onChange={handleInputChange} placeholder="Registered company address" aria-label="Registered Company Address" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
          </div>

          <div>
            <label htmlFor="industry" className="block text-sm mb-2">What Industry does your company operate in? <span className="text-red-500">*</span></label>
            <input id="industry" type="text" name="industry" value={formData.industry} onChange={handleInputChange} placeholder="Industry (e.g., Real Estate)" aria-label="Industry" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="idDocument" className="block text-sm mb-2">Certificate of Registration <span className="text-red-500">*</span></label>
              <div className="flex items-center">
                <label htmlFor="idDocument" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                  <input id="idDocument" type="file" onChange={(e) => handleFileChange(e, 'idDocument')} className="hidden" aria-label="Certificate of Registration" />
                </label>
                <span className="ml-4 text-sm text-gray-600">{formData.idDocument ? formData.idDocument.name : 'No file chosen'}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <button onClick={handleNext} className="bg-[#8b6f47] hover:bg-[#6d5838] text-white px-12 py-3 flex items-center gap-2 transition">Next <span>&gt;</span></button>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="contactFullName" className="block text-sm mb-2">Full Name <span className="text-red-500">*</span></label>
              <input id="contactFullName" type="text" name="contactFullName" value={formData.contactFullName} onChange={handleInputChange} placeholder="Your full name" aria-label="Full Name" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
            <div>
              <label htmlFor="designation" className="block text-sm mb-2">Designation <span className="text-red-500">*</span></label>
              <input id="designation" type="text" name="designation" value={formData.designation} onChange={handleInputChange} placeholder="Designation" aria-label="Designation" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
          </div>

          <div>
            <label htmlFor="yearsInEmployment" className="block text-sm mb-2">How long have you been with the company? <span className="text-red-500">*</span></label>
            <input id="yearsInEmployment" type="number" name="yearsInEmployment" value={formData.yearsInEmployment} onChange={handleInputChange} placeholder="Years in employment" aria-label="Years in Employment" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="officialPhoneNumber" className="block text-sm mb-2">Official Phone Number <span className="text-red-500">*</span></label>
              <div className="flex items-center border-b border-gray-300 py-2">
                <span className="text-sm text-gray-500">+234</span>
                <input id="officialPhoneNumber" type="tel" name="officialPhoneNumber" value={formData.officialPhoneNumber} onChange={handleInputChange} placeholder="201-555-0123" aria-label="Official Phone Number" className="flex-1 bg-transparent pl-3 focus:outline-none" />
              </div>
            </div>
            <div>
              <label htmlFor="yearsInEmployment" className="block text-sm mb-2">How long have you been with the company? <span className="text-red-500">*</span></label>
              <input id="yearsInEmployment" type="number" name="yearsInEmployment" value={formData.yearsInEmployment} onChange={handleInputChange} placeholder="Years in employment" aria-label="Years in Employment" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="officialEmail" className="block text-sm mb-2">Official Email Address <span className="text-red-500">*</span></label>
              <input id="officialEmail" type="email" name="officialEmail" value={formData.officialEmail} onChange={handleInputChange} placeholder="official@example.com" aria-label="Official Email Address" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
            <div>
              <label htmlFor="confirmEmail" className="block text-sm mb-2">Confirm Official Email Address <span className="text-red-500">*</span></label>
              <input id="confirmEmail" type="email" name="confirmEmail" value={formData.confirmEmail} onChange={handleInputChange} placeholder="Confirm official email" aria-label="Confirm Official Email Address" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="alternateOfficialEmail" className="block text-sm mb-2">Alternate Official Email Address</label>
              <input id="alternateOfficialEmail" type="email" name="alternateOfficialEmail" value={formData.alternateOfficialEmail} onChange={handleInputChange} placeholder="Alternate email" aria-label="Alternate Official Email Address" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm mb-2">Create a password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input id="password" type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleInputChange} placeholder="Enter password" aria-label="Password" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-0 top-2">{showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="confirmPassword" className="block text-sm mb-2">Confirm password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input id="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} placeholder="Confirm password" aria-label="Confirm Password" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-0 top-2">{showConfirmPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}</button>
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm mb-2">Create a password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input id="password" type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleInputChange} placeholder="Enter password" aria-label="Password" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-0 top-2">{showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}</button>
              </div>
            </div>
          </div>

          <div className="flex justify-between mt-12">
            <button onClick={handleBack} className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-8 py-3 flex items-center gap-2 transition">Back</button>
            <button onClick={handleNext} className="bg-[#8b6f47] hover:bg-[#6d5838] text-white px-12 py-3 flex items-center gap-2 transition">Next <span>&gt;</span></button>
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="passportPhoto" className="block text-sm mb-2">Passport Photograph <span className="text-red-500">*</span><span className="ml-1 text-gray-400 cursor-help" title="Info">(i)</span></label>
              <div className="flex items-center">
                <label htmlFor="passportPhoto" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                  <input id="passportPhoto" type="file" onChange={(e) => handleFileChange(e, 'passportPhoto')} className="hidden" aria-label="Passport Photograph" />
                </label>
                <span className="ml-4 text-sm text-gray-600">{formData.passportPhoto ? formData.passportPhoto.name : 'No file chosen'}</span>
              </div>
            </div>
            <div>
              <label htmlFor="meansOfId" className="block text-sm mb-2">Means of Identification <span className="text-red-500">*</span><span className="ml-1 text-gray-400 cursor-help" title="Info">(i)</span></label>
              <div className="flex items-center">
                <label htmlFor="meansOfId" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">Choose File
                  <input id="meansOfId" type="file" onChange={(e) => handleFileChange(e, 'meansOfId')} className="hidden" aria-label="Means of Identification" />
                </label>
                <span className="ml-4 text-sm text-gray-600">{formData.meansOfId ? formData.meansOfId.name : 'No file chosen'}</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="sourceOfFunds" className="block text-sm mb-2">Source of Funds <span className="text-red-500">*</span><span className="ml-1 text-gray-400 cursor-help" title="Info">(i)</span></label>
            <input id="sourceOfFunds" type="text" name="sourceOfFunds" value={formData.sourceOfFunds} onChange={handleInputChange} placeholder="Source of funds" aria-label="Source of Funds" className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" />
          </div>

          <div className="bg-transparent border border-gray-200 p-6 rounded">
            <p className="text-sm text-gray-600 mb-4">Please read all website policies. Only accept the terms when you are fully satisfied with all conditions.</p>
            <div className="space-y-3">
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
            </div>
          </div>

          <div className="flex justify-between mt-12">
            <button onClick={handleBack} className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-8 py-3 flex items-center gap-2 transition">Back</button>
            <button onClick={handleFinish} className="bg-[#8b6f47] hover:bg-[#6d5838] text-white px-12 py-3 flex items-center gap-2 transition">Finish <span>&gt;</span></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Step1corporatesignup;
