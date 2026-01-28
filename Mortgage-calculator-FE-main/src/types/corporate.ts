export interface CorporateFormData {
  companyName: string;
  registeredNumber: string;
  registeredAddress: string;
  industry: string;
  contactFullName: string;
  designation: string;
  yearsInEmployment: string;
  officialPhoneNumber: string;
  officialEmail: string;
  confirmEmail: string;
  alternateOfficialEmail: string;
  password: string;
  confirmPassword: string;
    idDocument: File | null;
    meansOfId: File | null;
    passportPhoto: File | null;
  sourceOfFunds: string;
  privacyPolicy: boolean;
  termsCondition: boolean;
  cookiePolicy: boolean;
}

export const corporateFormInitial: CorporateFormData = {
  companyName: '',
  registeredNumber: '',
  registeredAddress: '',
  industry: '',
  contactFullName: '',
  designation: '',
  yearsInEmployment: '',
  officialPhoneNumber: '',
  officialEmail: '',
  confirmEmail: '',
  alternateOfficialEmail: '',
  password: '',
  confirmPassword: '',
    idDocument: null,
    meansOfId: null,
    passportPhoto: null,
  sourceOfFunds: '',
  privacyPolicy: false,
  termsCondition: false,
  cookiePolicy: false
};
