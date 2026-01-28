export interface JointOwnerFormData {
  // Primary applicant
  firstName: string;
  lastName: string;
  userEmail: string;
  confirmEmail: string;
  dateOfBirth: string;
  gender: string;
  houseAddress: string;
  phoneNumber: string;
  alternativeEmail: string;
  password: string;
  confirmPassword: string;
  referral: string;
  
  // Co-owners
  coOwners: CoOwner[];
  
  // Employment
  companyName: string;
  industry: string;
  coOwnerCompanyName: string;
  coOwnerIndustry: string;
  
  // Documentation
  idDocument: File | null;
  passportPhoto: File | null;
  sourceOfFunds: string;
  coOwnerIdDocument: File | null;
  coOwnerPassportPhoto: File | null;
  coOwnerSourceOfFunds: string;
  
  // Policies
  privacyPolicy: boolean;
  termsCondition: boolean;
  cookiePolicy: boolean;
}

export interface CoOwner {
  id: string;
  firstName: string;
  lastName: string;
  userEmail: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  houseAddress: string;
  password: string;
  confirmPassword: string;
}

export const jointOwnerFormInitial: JointOwnerFormData = {
  firstName: '',
  lastName: '',
  userEmail: '',
  confirmEmail: '',
  dateOfBirth: '',
  gender: '',
  houseAddress: '',
  phoneNumber: '',
  alternativeEmail: '',
  password: '',
  confirmPassword: '',
  referral: '',
  coOwners: [],
  companyName: '',
  industry: '',
  coOwnerCompanyName: '',
  coOwnerIndustry: '',
  idDocument: null,
  passportPhoto: null,
  sourceOfFunds: '',
  coOwnerIdDocument: null,
  coOwnerPassportPhoto: null,
  coOwnerSourceOfFunds: '',
  privacyPolicy: false,
  termsCondition: false,
  cookiePolicy: false
};
