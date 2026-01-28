import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, Calendar, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useJointOwnerStore } from '../../store/jointOwnerStore';
import { jointOwnerSchema } from '../../schemas/jointOwner';
import { validateForm, getFieldError, hasErrors } from '../../lib/validation';
import type { CoOwner } from '../../types/jointOwner';
import { submitJointOwnerSignupFD } from '../../lib/api';

const Step1JointOwner: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const {
    formData,
    currentStep,
    errors,
    setForm,
    setStep,
    addCoOwner,
    removeCoOwner,
    setErrors,
    clearErrors,
    reset
  } = useJointOwnerStore();

  const progressText = useMemo(() => `${currentStep}/4`, [currentStep]);
  const progressWidth = useMemo(() => {
    const widths = { 1: 'w-1/4', 2: 'w-2/4', 3: 'w-3/4', 4: 'w-full' } as const;
    return widths[currentStep as keyof typeof widths];
  }, [currentStep]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    
    // Clear error for this field when user starts typing
    if (getFieldError(errors, name)) {
      clearErrors();
    }
    
    setForm({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files ? e.target.files[0] : null;
    
    // Clear error for this field when user selects a file
    if (getFieldError(errors, fieldName)) {
      clearErrors();
    }
    
    setForm({
      ...formData,
      [fieldName]: file
    });
  };

  const handleCoOwnerChange = (id: string, field: keyof CoOwner, value: string) => {
    // Clear errors when user modifies co-owner data
    if (hasErrors(errors)) {
      clearErrors();
    }
    
    const updatedCoOwners = formData.coOwners.map((owner) =>
      owner.id === id ? { ...owner, [field]: value } : owner
    );
    
    setForm({
      ...formData,
      coOwners: updatedCoOwners
    });
  };

  const handleAddCoOwner = () => {
    const newCoOwner: CoOwner = {
      id: Date.now().toString(),
      firstName: '',
      lastName: '',
      userEmail: '',
      phoneNumber: '',
      dateOfBirth: '',
      gender: '',
      houseAddress: '',
      password: '',
      confirmPassword: ''
    };
    addCoOwner(newCoOwner);
  };

  const handleRemoveCoOwner = (id: string) => {
    removeCoOwner(id);
  };

  const handleBack = () => {
    if (currentStep === 1) {
      navigate(-1);
      return;
    }
    setStep(currentStep - 1);
  };

  const validateCurrentStep = (): boolean => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.firstName?.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName?.trim()) newErrors.lastName = 'Last name is required';

      if (!formData.userEmail?.trim()) {
        newErrors.userEmail = 'User email is required';
      } else if (!emailPattern.test(formData.userEmail)) {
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
    }

    if (currentStep === 2) {
      if (!formData.coOwners.length) {
        newErrors.coOwners = 'Add at least one co-owner';
      } else {
        formData.coOwners.some((owner, index) => {
          if (!owner.firstName?.trim()) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (!owner.lastName?.trim()) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (!owner.userEmail?.trim()) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (owner.userEmail && !emailPattern.test(owner.userEmail)) {
            newErrors.coOwners = `Invalid co-owner email format (Co-Owner ${index + 1})`;
            return true;
          }
          if (!owner.phoneNumber?.trim()) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (!owner.dateOfBirth?.trim()) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (!owner.gender) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (!owner.houseAddress?.trim()) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (!owner.password?.trim()) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (owner.password && owner.password.length < 8) {
            newErrors.coOwners = `Co-owner password must be at least 8 characters (Co-Owner ${index + 1})`;
            return true;
          }
          if (!owner.confirmPassword?.trim()) {
            newErrors.coOwners = `Please complete all required co-owner fields (Co-Owner ${index + 1})`;
            return true;
          }
          if (owner.password !== owner.confirmPassword) {
            newErrors.coOwners = `Co-owner passwords do not match (Co-Owner ${index + 1})`;
            return true;
          }
          return false;
        });
      }
    }

    if (currentStep === 3) {
      if (!formData.companyName?.trim()) newErrors.companyName = 'Company name is required';
      if (!formData.industry?.trim()) newErrors.industry = 'Industry is required';
      if (!formData.coOwnerCompanyName?.trim()) newErrors.coOwnerCompanyName = 'Co-owner company name is required';
      if (!formData.coOwnerIndustry?.trim()) newErrors.coOwnerIndustry = 'Co-owner industry is required';
    }

    if (currentStep === 4) {
      if (!formData.idDocument) newErrors.idDocument = 'ID document is required';
      if (!formData.passportPhoto) newErrors.passportPhoto = 'Passport photo is required';
      if (!formData.sourceOfFunds?.trim()) newErrors.sourceOfFunds = 'Source of funds is required';
      if (!formData.coOwnerIdDocument) newErrors.coOwnerIdDocument = 'Co-owner ID document is required';
      if (!formData.coOwnerPassportPhoto) newErrors.coOwnerPassportPhoto = 'Co-owner passport photo is required';
      if (!formData.coOwnerSourceOfFunds?.trim()) newErrors.coOwnerSourceOfFunds = 'Co-owner source of funds is required';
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
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setStep(currentStep + 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate entire form before submission
    const { success, errors: validationErrors } = validateForm(jointOwnerSchema, formData);
    
    if (!success) {
      setErrors(validationErrors);
      return;
    }
    
    try {
      const fd = new FormData();
      
      // Personal data
      fd.append('firstName', formData.firstName);
      fd.append('lastName', formData.lastName);
      fd.append('userEmail', formData.userEmail);
      fd.append('confirmEmail', formData.confirmEmail);
      fd.append('dateOfBirth', formData.dateOfBirth);
      fd.append('gender', formData.gender);
      fd.append('houseAddress', formData.houseAddress);
      fd.append('phoneNumber', formData.phoneNumber);
      fd.append('alternativeEmail', formData.alternativeEmail);
      fd.append('password', formData.password);
      fd.append('confirmPassword', formData.confirmPassword);
      fd.append('referral', formData.referral);
      
      // Co-owners
      fd.append('coOwners', JSON.stringify(formData.coOwners));
      
      // Employment details
      fd.append('companyName', formData.companyName);
      fd.append('industry', formData.industry);
      fd.append('coOwnerCompanyName', formData.coOwnerCompanyName);
      fd.append('coOwnerIndustry', formData.coOwnerIndustry);
      
      // Documentation
      fd.append('sourceOfFunds', formData.sourceOfFunds);
      fd.append('coOwnerSourceOfFunds', formData.coOwnerSourceOfFunds);
      
      // Policies
      fd.append('privacyPolicy', String(formData.privacyPolicy));
      fd.append('termsCondition', String(formData.termsCondition));
      fd.append('cookiePolicy', String(formData.cookiePolicy));
      
      // Files
      if (formData.idDocument) fd.append('idDocument', formData.idDocument);
      if (formData.passportPhoto) fd.append('passportPhoto', formData.passportPhoto);
      if (formData.coOwnerIdDocument) fd.append('coOwnerIdDocument', formData.coOwnerIdDocument);
      if (formData.coOwnerPassportPhoto) fd.append('coOwnerPassportPhoto', formData.coOwnerPassportPhoto);

      await submitJointOwnerSignupFD(fd);
      
      // Reset form and navigate on success
      reset();
      navigate('/');
    } catch (error) {
      console.error('Joint owner signup failed', error);
      setErrors({ submit: 'Could not submit the form. Please review your entries and try again.' });
    }
  };

  const stepTitles = ['Personal Data', 'Co-Owner Personal Data', 'Employment Details', 'Documentation/KYC'];

  return (
    <div className="max-w-4xl mx-auto px-8 py-16">
      <div className="mb-8">
        <h2 className="text-xl font-normal mb-2">{stepTitles[currentStep - 1]}</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm">{progressText}</span>
          <div className="flex-1 h-1 bg-gray-200">
            <div className={`h-full ${progressWidth} bg-[#8b6f47] transition-all duration-300`}></div>
          </div>
        </div>
      </div>

      {/* Display submit error if exists */}
      {getFieldError(errors, 'submit') && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
          {getFieldError(errors, 'submit')}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm mb-2">First Name <span className="text-red-500">*</span></label>
                <input 
                  id="firstName" 
                  type="text" 
                  name="firstName" 
                  value={formData.firstName} 
                  onChange={handleInputChange} 
                  placeholder="First name" 
                  aria-label="First Name" 
                  className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                    getFieldError(errors, 'firstName') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                  }`}
                />
                {getFieldError(errors, 'firstName') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'firstName')}</p>
                )}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm mb-2">Last Name <span className="text-red-500">*</span></label>
                <input 
                  id="lastName" 
                  type="text" 
                  name="lastName" 
                  value={formData.lastName} 
                  onChange={handleInputChange} 
                  placeholder="Last name" 
                  aria-label="Last Name" 
                  className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                    getFieldError(errors, 'lastName') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                  }`}
                />
                {getFieldError(errors, 'lastName') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'lastName')}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="userEmail" className="block text-sm mb-2">User Email <span className="text-red-500">*</span></label>
              <input 
                id="userEmail" 
                type="email" 
                name="userEmail" 
                value={formData.userEmail} 
                onChange={handleInputChange} 
                placeholder="you@example.com" 
                aria-label="User Email" 
                className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                  getFieldError(errors, 'userEmail') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                }`}
              />
              {getFieldError(errors, 'userEmail') && (
                <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'userEmail')}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmEmail" className="block text-sm mb-2">Confirm User Email <span className="text-red-500">*</span></label>
              <input 
                id="confirmEmail" 
                type="email" 
                name="confirmEmail" 
                value={formData.confirmEmail} 
                onChange={handleInputChange} 
                placeholder="Confirm your email" 
                aria-label="Confirm User Email" 
                className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                  getFieldError(errors, 'confirmEmail') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                }`}
              />
              {getFieldError(errors, 'confirmEmail') && (
                <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'confirmEmail')}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="dateOfBirth" className="block text-sm mb-2">Date of Birth <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input 
                    id="dateOfBirth" 
                    type="text" 
                    name="dateOfBirth" 
                    value={formData.dateOfBirth} 
                    onChange={handleInputChange} 
                    placeholder="DD/MM/YYYY" 
                    aria-label="Date of Birth" 
                    className={`w-full border-b bg-transparent py-2 focus:outline-none pr-8 ${
                      getFieldError(errors, 'dateOfBirth') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                    }`}
                  />
                  <Calendar className="absolute right-0 top-2 w-5 h-5 text-gray-400" />
                </div>
                {getFieldError(errors, 'dateOfBirth') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'dateOfBirth')}</p>
                )}
              </div>
              <div>
                <label htmlFor="gender" className="block text-sm mb-2">Gender <span className="text-red-500">*</span></label>
                <select 
                  id="gender" 
                  name="gender" 
                  value={formData.gender} 
                  onChange={handleInputChange} 
                  title="Select your gender" 
                  aria-label="Gender" 
                  className={`w-full border-b bg-transparent py-2 focus:outline-none appearance-none ${
                    getFieldError(errors, 'gender') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                  }`}
                >
                  <option value="">Select your gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {getFieldError(errors, 'gender') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'gender')}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="houseAddress" className="block text-sm mb-2">House Address <span className="text-red-500">*</span></label>
              <input 
                id="houseAddress" 
                type="text" 
                name="houseAddress" 
                value={formData.houseAddress} 
                onChange={handleInputChange} 
                placeholder="Your house address" 
                aria-label="House Address" 
                className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                  getFieldError(errors, 'houseAddress') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                }`}
              />
              {getFieldError(errors, 'houseAddress') && (
                <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'houseAddress')}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="phoneNumber" className="block text-sm mb-2">Phone Number <span className="text-red-500">*</span></label>
                <div className={`flex items-center border-b py-2 ${
                  getFieldError(errors, 'phoneNumber') ? 'border-red-500' : 'border-gray-300'
                }`}>
                  <div className="flex items-center gap-2 pr-3 border-r border-gray-300">
                    <span className="text-xl">🇺🇸</span>
                    <span className="text-sm">+1</span>
                  </div>
                  <input 
                    id="phoneNumber" 
                    type="tel" 
                    name="phoneNumber" 
                    value={formData.phoneNumber} 
                    onChange={handleInputChange} 
                    placeholder="201-555-0123" 
                    aria-label="Phone Number" 
                    className="flex-1 bg-transparent pl-3 focus:outline-none" 
                  />
                </div>
                {getFieldError(errors, 'phoneNumber') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'phoneNumber')}</p>
                )}
              </div>
              <div>
                <label htmlFor="alternativeEmail" className="block text-sm mb-2">Alternative Email</label>
                <input 
                  id="alternativeEmail" 
                  type="email" 
                  name="alternativeEmail" 
                  value={formData.alternativeEmail} 
                  onChange={handleInputChange} 
                  placeholder="Alternate email" 
                  aria-label="Alternative Email" 
                  className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="password" className="block text-sm mb-2">Password <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input 
                    id="password" 
                    type={showPassword ? 'text' : 'password'} 
                    name="password" 
                    value={formData.password} 
                    onChange={handleInputChange} 
                    placeholder="enter a password" 
                    aria-label="Password" 
                    className={`w-full border-b bg-transparent py-2 focus:outline-none pr-8 ${
                      getFieldError(errors, 'password') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                    }`}
                  />
                  <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-0 top-2">
                    {showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}
                  </button>
                </div>
                {getFieldError(errors, 'password') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'password')}</p>
                )}
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-sm mb-2">Confirm Password <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input 
                    id="confirmPassword" 
                    type={showConfirmPassword ? 'text' : 'password'} 
                    name="confirmPassword" 
                    value={formData.confirmPassword} 
                    onChange={handleInputChange} 
                    placeholder="enter your password again" 
                    aria-label="Confirm Password" 
                    className={`w-full border-b bg-transparent py-2 focus:outline-none pr-8 ${
                      getFieldError(errors, 'confirmPassword') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                    }`}
                  />
                  <button type="button" onClick={() => setShowConfirmPassword((prev) => !prev)} className="absolute right-0 top-2">
                    {showConfirmPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}
                  </button>
                </div>
                {getFieldError(errors, 'confirmPassword') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'confirmPassword')}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="referral" className="block text-sm mb-2">Who referred you to the project? <span className="text-red-500">*</span></label>
              <input 
                id="referral" 
                type="text" 
                name="referral" 
                value={formData.referral} 
                onChange={handleInputChange} 
                placeholder="Who referred you?" 
                aria-label="Referral" 
                className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                  getFieldError(errors, 'referral') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                }`}
              />
              {getFieldError(errors, 'referral') && (
                <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'referral')}</p>
              )}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            {getFieldError(errors, 'coOwners') && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                {getFieldError(errors, 'coOwners')}
              </div>
            )}
            
            {formData.coOwners.map((coOwner, index) => (
              <div key={coOwner.id} className="border border-gray-200 rounded p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-normal">Co-Owner {index + 1}</h3>
                  {formData.coOwners.length > 1 && (
                    <button type="button" onClick={() => handleRemoveCoOwner(coOwner.id)} className="text-sm text-red-600 hover:underline">Remove</button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label htmlFor={`coFirst-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's First Name <span className="text-red-500">*</span></label>
                    <input 
                      id={`coFirst-${coOwner.id}`} 
                      type="text" 
                      value={coOwner.firstName} 
                      onChange={(e) => handleCoOwnerChange(coOwner.id, 'firstName', e.target.value)} 
                      aria-label="Co-owner First Name" 
                      className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" 
                    />
                  </div>
                  <div>
                    <label htmlFor={`coLast-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's Last Name <span className="text-red-500">*</span></label>
                    <input 
                      id={`coLast-${coOwner.id}`} 
                      type="text" 
                      value={coOwner.lastName} 
                      onChange={(e) => handleCoOwnerChange(coOwner.id, 'lastName', e.target.value)} 
                      aria-label="Co-owner Last Name" 
                      className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" 
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`coEmail-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's User Email <span className="text-red-500">*</span></label>
                  <input 
                    id={`coEmail-${coOwner.id}`} 
                    type="email" 
                    value={coOwner.userEmail} 
                    onChange={(e) => handleCoOwnerChange(coOwner.id, 'userEmail', e.target.value)} 
                    aria-label="Co-owner Email" 
                    className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" 
                  />
                </div>

                <div>
                  <label htmlFor={`coPhone-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's Phone Number <span className="text-red-500">*</span></label>
                  <div className="flex items-center border-b border-gray-300 py-2">
                    <div className="flex items-center gap-2 pr-3 border-r border-gray-300">
                      <span className="text-xl">🇺🇸</span>
                      <span className="text-sm">+1</span>
                    </div>
                    <input 
                      id={`coPhone-${coOwner.id}`} 
                      type="tel" 
                      value={coOwner.phoneNumber} 
                      onChange={(e) => handleCoOwnerChange(coOwner.id, 'phoneNumber', e.target.value)} 
                      placeholder="201-555-0123" 
                      aria-label="Co-owner Phone" 
                      className="flex-1 bg-transparent pl-3 focus:outline-none" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label htmlFor={`coDob-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's Date of Birth <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input 
                        id={`coDob-${coOwner.id}`} 
                        type="text" 
                        value={coOwner.dateOfBirth} 
                        onChange={(e) => handleCoOwnerChange(coOwner.id, 'dateOfBirth', e.target.value)} 
                        placeholder="DD/MM/YYYY" 
                        aria-label="Co-owner Date of Birth" 
                        className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" 
                      />
                      <Calendar className="absolute right-0 top-2 w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor={`coGender-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's Gender <span className="text-red-500">*</span></label>
                    <select 
                      id={`coGender-${coOwner.id}`} 
                      value={coOwner.gender} 
                      onChange={(e) => handleCoOwnerChange(coOwner.id, 'gender', e.target.value)} 
                      aria-label="Co-owner Gender" 
                      className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none appearance-none"
                    >
                      <option value="">Select your gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor={`coAddress-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's House Address <span className="text-red-500">*</span></label>
                  <input 
                    id={`coAddress-${coOwner.id}`} 
                    type="text" 
                    value={coOwner.houseAddress} 
                    onChange={(e) => handleCoOwnerChange(coOwner.id, 'houseAddress', e.target.value)} 
                    aria-label="Co-owner House Address" 
                    className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label htmlFor={`coPassword-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's Password <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input 
                        id={`coPassword-${coOwner.id}`} 
                        type={showPassword ? 'text' : 'password'} 
                        value={coOwner.password} 
                        onChange={(e) => handleCoOwnerChange(coOwner.id, 'password', e.target.value)} 
                        placeholder="enter a password" 
                        aria-label="Co-owner Password" 
                        className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" 
                      />
                      <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-0 top-2">
                        {showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor={`coConfirmPassword-${coOwner.id}`} className="block text-sm mb-2">Co-Owner's Confirm Password <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input 
                        id={`coConfirmPassword-${coOwner.id}`} 
                        type={showConfirmPassword ? 'text' : 'password'} 
                        value={coOwner.confirmPassword} 
                        onChange={(e) => handleCoOwnerChange(coOwner.id, 'confirmPassword', e.target.value)} 
                        placeholder="enter your password again" 
                        aria-label="Co-owner Confirm Password" 
                        className="w-full border-b border-gray-300 bg-transparent py-2 focus:border-[#8b6f47] focus:outline-none pr-8" 
                      />
                      <button type="button" onClick={() => setShowConfirmPassword((prev) => !prev)} className="absolute right-0 top-2">
                        {showConfirmPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-end">
              <button type="button" onClick={handleAddCoOwner} className="border-2 border-[#8b6f47] text-[#8b6f47] px-6 py-2 flex items-center gap-2 hover:bg-[#8b6f47] hover:text-white transition">
                <Plus className="w-4 h-4" />
                Add Co-Owner
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-normal mb-4">Employment Details</h3>
              <div className="space-y-6">
                <div>
                  <label htmlFor="companyName" className="block text-sm mb-2">Name of Company or Business <span className="text-red-500">*</span></label>
                  <input 
                    id="companyName" 
                    type="text" 
                    name="companyName" 
                    value={formData.companyName} 
                    onChange={handleInputChange} 
                    placeholder="Company or business name" 
                    aria-label="Company or Business Name" 
                    className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                      getFieldError(errors, 'companyName') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                    }`}
                  />
                  {getFieldError(errors, 'companyName') && (
                    <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'companyName')}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="industry" className="block text-sm mb-2">What industry does the company operate? <span className="text-red-500">*</span></label>
                  <input 
                    id="industry" 
                    type="text" 
                    name="industry" 
                    value={formData.industry} 
                    onChange={handleInputChange} 
                    placeholder="Industry (e.g., Real Estate)" 
                    aria-label="Industry" 
                    className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                      getFieldError(errors, 'industry') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                    }`}
                  />
                  {getFieldError(errors, 'industry') && (
                    <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'industry')}</p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-normal mb-4">Co-Owner's Employment Details</h3>
              <div className="space-y-6">
                <div>
                  <label htmlFor="coOwnerCompanyName" className="block text-sm mb-2">Co-Owner's Name of Company or Business <span className="text-red-500">*</span></label>
                  <input 
                    id="coOwnerCompanyName" 
                    type="text" 
                    name="coOwnerCompanyName" 
                    value={formData.coOwnerCompanyName} 
                    onChange={handleInputChange} 
                    placeholder="Co-owner company name" 
                    aria-label="Co-Owner Company Name" 
                    className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                      getFieldError(errors, 'coOwnerCompanyName') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                    }`}
                  />
                  {getFieldError(errors, 'coOwnerCompanyName') && (
                    <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'coOwnerCompanyName')}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="coOwnerIndustry" className="block text-sm mb-2">Co-Owner's What industry does the company operate? <span className="text-red-500">*</span></label>
                  <input 
                    id="coOwnerIndustry" 
                    type="text" 
                    name="coOwnerIndustry" 
                    value={formData.coOwnerIndustry} 
                    onChange={handleInputChange} 
                    placeholder="Industry (e.g., Real Estate)" 
                    aria-label="Co-Owner Industry" 
                    className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                      getFieldError(errors, 'coOwnerIndustry') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                    }`}
                  />
                  {getFieldError(errors, 'coOwnerIndustry') && (
                    <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'coOwnerIndustry')}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-normal mb-4">Documentation/KYC</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label htmlFor="idDocument" className="block text-sm mb-2">Name of Company or Business <span className="text-red-500">*</span></label>
                  <div className="flex items-center">
                    <label htmlFor="idDocument" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">
                      Choose File
                      <input 
                        id="idDocument" 
                        type="file" 
                        onChange={(e) => handleFileChange(e, 'idDocument')} 
                        className="hidden" 
                        aria-label="Name of Company or Business document" 
                      />
                    </label>
                    <span className="ml-4 text-sm text-gray-600">{formData.idDocument ? formData.idDocument.name : 'No file chosen'}</span>
                  </div>
                  {getFieldError(errors, 'idDocument') && (
                    <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'idDocument')}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="passportPhoto" className="block text-sm mb-2">Passport Photograph <span className="text-red-500">*</span><span className="ml-1 text-gray-400 cursor-help" title="Info">ⓘ</span></label>
                  <div className="flex items-center">
                    <label htmlFor="passportPhoto" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">
                      Choose File
                      <input 
                        id="passportPhoto" 
                        type="file" 
                        onChange={(e) => handleFileChange(e, 'passportPhoto')} 
                        className="hidden" 
                        aria-label="Passport Photograph" 
                      />
                    </label>
                    <span className="ml-4 text-sm text-gray-600">{formData.passportPhoto ? formData.passportPhoto.name : 'No file chosen'}</span>
                  </div>
                  {getFieldError(errors, 'passportPhoto') && (
                    <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'passportPhoto')}</p>
                  )}
                </div>
              </div>
              <div className="mt-6">
                <label htmlFor="sourceOfFunds" className="block text-sm mb-2">Source of Funds <span className="text-red-500">*</span><span className="ml-1 text-gray-400 cursor-help" title="Info">ⓘ</span></label>
                <input 
                  id="sourceOfFunds" 
                  type="text" 
                  name="sourceOfFunds" 
                  value={formData.sourceOfFunds} 
                  onChange={handleInputChange} 
                  aria-label="Source of Funds" 
                  className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                    getFieldError(errors, 'sourceOfFunds') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                  }`}
                />
                {getFieldError(errors, 'sourceOfFunds') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'sourceOfFunds')}</p>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-normal mb-4">Co-Owner's Documentation/KYC</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label htmlFor="coOwnerIdDocument" className="block text-sm mb-2">Co-Owner's Name of Company or Business <span className="text-red-500">*</span></label>
                  <div className="flex items-center">
                    <label htmlFor="coOwnerIdDocument" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">
                      Choose File
                      <input 
                        id="coOwnerIdDocument" 
                        type="file" 
                        onChange={(e) => handleFileChange(e, 'coOwnerIdDocument')} 
                        className="hidden" 
                        aria-label="Co-Owner document" 
                      />
                    </label>
                    <span className="ml-4 text-sm text-gray-600">{formData.coOwnerIdDocument ? formData.coOwnerIdDocument.name : 'No file chosen'}</span>
                  </div>
                  {getFieldError(errors, 'coOwnerIdDocument') && (
                    <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'coOwnerIdDocument')}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="coOwnerPassportPhoto" className="block text-sm mb-2">Co-Owner's Passport Photograph <span className="text-red-500">*</span><span className="ml-1 text-gray-400 cursor-help" title="Info">ⓘ</span></label>
                  <div className="flex items-center">
                    <label htmlFor="coOwnerPassportPhoto" className="bg-[#d4af37] text-white px-4 py-2 cursor-pointer hover:bg-[#c49d2a]">
                      Choose File
                      <input 
                        id="coOwnerPassportPhoto" 
                        type="file" 
                        onChange={(e) => handleFileChange(e, 'coOwnerPassportPhoto')} 
                        className="hidden" 
                        aria-label="Co-Owner Passport Photograph" 
                      />
                    </label>
                    <span className="ml-4 text-sm text-gray-600">{formData.coOwnerPassportPhoto ? formData.coOwnerPassportPhoto.name : 'No file chosen'}</span>
                  </div>
                  {getFieldError(errors, 'coOwnerPassportPhoto') && (
                    <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'coOwnerPassportPhoto')}</p>
                  )}
                </div>
              </div>
              <div className="mt-6">
                <label htmlFor="coOwnerSourceOfFunds" className="block text-sm mb-2">Co-Owner's Source of Funds <span className="text-red-500">*</span><span className="ml-1 text-gray-400 cursor-help" title="Info">ⓘ</span></label>
                <input 
                  id="coOwnerSourceOfFunds" 
                  type="text" 
                  name="coOwnerSourceOfFunds" 
                  value={formData.coOwnerSourceOfFunds} 
                  onChange={handleInputChange} 
                  aria-label="Co-Owner Source of Funds" 
                  className={`w-full border-b bg-transparent py-2 focus:outline-none ${
                    getFieldError(errors, 'coOwnerSourceOfFunds') ? 'border-red-500' : 'border-gray-300 focus:border-[#8b6f47]'
                  }`}
                />
                {getFieldError(errors, 'coOwnerSourceOfFunds') && (
                  <p className="text-red-500 text-xs mt-1">{getFieldError(errors, 'coOwnerSourceOfFunds')}</p>
                )}
              </div>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded">
              <p className="text-sm text-gray-600 mb-4">Please read all website policies. Only accept the terms when you are fully satisfied with all conditions.</p>
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    id="privacyPolicy" 
                    name="privacyPolicy" 
                    checked={formData.privacyPolicy} 
                    onChange={handleInputChange} 
                    aria-label="Accept Privacy Policy" 
                    className="mt-1 w-4 h-4 accent-[#8b6f47]" 
                  />
                  <span className="text-sm flex items-center gap-2"><span className="text-gray-400">ⓘ</span>I accept the Privacy Policy</span>
                </label>
                {getFieldError(errors, 'privacyPolicy') && (
                  <p className="text-red-500 text-xs ml-7">{getFieldError(errors, 'privacyPolicy')}</p>
                )}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    id="termsCondition" 
                    name="termsCondition" 
                    checked={formData.termsCondition} 
                    onChange={handleInputChange} 
                    aria-label="Accept Terms and Condition" 
                    className="mt-1 w-4 h-4 accent-[#8b6f47]" 
                  />
                  <span className="text-sm flex items-center gap-2"><span className="text-gray-400">ⓘ</span>I accept the Terms and Condition</span>
                </label>
                {getFieldError(errors, 'termsCondition') && (
                  <p className="text-red-500 text-xs ml-7">{getFieldError(errors, 'termsCondition')}</p>
                )}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    id="cookiePolicy" 
                    name="cookiePolicy" 
                    checked={formData.cookiePolicy} 
                    onChange={handleInputChange} 
                    aria-label="Accept Cookie Policy" 
                    className="mt-1 w-4 h-4 accent-[#8b6f47]" 
                  />
                  <span className="text-sm flex items-center gap-2"><span className="text-gray-400">ⓘ</span>I accept the Cookie Policy</span>
                </label>
                {getFieldError(errors, 'cookiePolicy') && (
                  <p className="text-red-500 text-xs ml-7">{getFieldError(errors, 'cookiePolicy')}</p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-4">
          <button type="button" onClick={handleBack} className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-8 py-3 flex items-center gap-2 transition">
            <span>←</span>
            Back
          </button>
          {currentStep < 4 ? (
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

export default Step1JointOwner;