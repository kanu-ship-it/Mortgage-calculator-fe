export interface IndividualFormData {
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
  companyName: string;
  industry: string;
  idDocument: File | null;
  passportPhoto: File | null;
  sourceOfFunds: string;
  privacyPolicy: boolean;
  termsCondition: boolean;
  cookiePolicy: boolean;
}

export const individualFormInitial: IndividualFormData = {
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
  companyName: '',
  industry: '',
  idDocument: null,
  passportPhoto: null,
  sourceOfFunds: '',
  privacyPolicy: false,
  termsCondition: false,
  cookiePolicy: false
};
