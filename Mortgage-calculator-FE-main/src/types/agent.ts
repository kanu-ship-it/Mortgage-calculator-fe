export interface AgentFormData {
  fullName: string;
  businessName: string;
  isRegistered: string;
  registrationNumber: string;
  apartmentsSold: string;
  highestValue: string;
  phoneNumber: string;
  officialEmail: string;
  confirmOfficialEmail: string;
  password: string;
  confirmPassword: string;
  idDocument: File | null;
  passportPhoto: File | null;
  sourceOfFunds: string;
  coOwnerIdDocument: File | null;
  coOwnerPassportPhoto: File | null;
  coOwnerSourceOfFunds: string;
  privacyPolicy: boolean;
  termsCondition: boolean;
  cookiePolicy: boolean;
}

export const agentFormInitial: AgentFormData = {
  fullName: '',
  businessName: '',
  isRegistered: '',
  registrationNumber: '',
  apartmentsSold: '',
  highestValue: '',
  phoneNumber: '',
  officialEmail: '',
  confirmOfficialEmail: '',
  password: '',
  confirmPassword: '',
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
