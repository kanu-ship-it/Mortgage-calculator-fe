import { individualSchema } from '../schemas/individual';
import { corporateSchema } from '../schemas/corporate';
import { jointOwnerSchema } from '../schemas/jointOwner';
import { agentSchema } from '../schemas/agent';

/**
 * Centralized API endpoint configuration
 */
export const API_ENDPOINTS = {
  individual: '/api/signup/individual',
  corporate: '/api/signup/corporate',
  jointOwner: '/api/signup/joint-owner',
  agent: '/api/signup/agent',
} as const;

/**
 * Signup type definitions
 */
export type SignupType = keyof typeof API_ENDPOINTS;

/**
 * Schema mapping for each signup type
 */
export const SIGNUP_SCHEMAS = {
  individual: individualSchema,
  corporate: corporateSchema,
  jointOwner: jointOwnerSchema,
  agent: agentSchema,
} as const;

/**
 * File fields for each signup type
 */
export const FILE_FIELDS: Record<SignupType, string[]> = {
  individual: ['idDocument', 'passportPhoto'],
  corporate: ['idDocument', 'passportPhoto'],
  jointOwner: ['idDocument', 'passportPhoto', 'coOwnerIdDocument', 'coOwnerPassportPhoto'],
  agent: ['idDocument', 'passportPhoto', 'coOwnerIdDocument', 'coOwnerPassportPhoto'],
};

/**
 * Step configuration for multi-step forms
 */
export const SIGNUP_STEPS: Record<SignupType, { label: string; fields: string[] }[]> = {
  individual: [
    {
      label: 'Personal Data',
      fields: ['firstName', 'lastName', 'userEmail', 'confirmEmail', 'dateOfBirth', 'gender', 'houseAddress', 'phoneNumber', 'alternativeEmail', 'password', 'confirmPassword', 'referral']
    },
    {
      label: 'Verification Details',
      fields: ['companyName', 'industry', 'idDocument', 'passportPhoto', 'sourceOfFunds', 'privacyPolicy', 'termsCondition', 'cookiePolicy']
    }
  ],
  corporate: [
    {
      label: 'Company Information',
      fields: ['companyName', 'registeredNumber', 'registeredAddress', 'industry']
    },
    {
      label: 'Contact Person',
      fields: ['contactFullName', 'designation', 'yearsInEmployment', 'officialPhoneNumber', 'officialEmail', 'confirmEmail', 'alternateOfficialEmail', 'password', 'confirmPassword']
    },
    {
      label: 'Documentation',
      fields: ['idDocument', 'passportPhoto', 'sourceOfFunds', 'privacyPolicy', 'termsCondition', 'cookiePolicy']
    }
  ],
  jointOwner: [
    {
      label: 'Primary Applicant',
      fields: ['firstName', 'lastName', 'userEmail', 'confirmEmail', 'dateOfBirth', 'gender', 'houseAddress', 'phoneNumber', 'alternativeEmail', 'password', 'confirmPassword', 'referral']
    },
    {
      label: 'Co-Owners',
      fields: ['coOwners']
    },
    {
      label: 'Employment Details',
      fields: ['companyName', 'industry', 'coOwnerCompanyName', 'coOwnerIndustry']
    },
    {
      label: 'Documentation',
      fields: ['idDocument', 'passportPhoto', 'sourceOfFunds', 'coOwnerIdDocument', 'coOwnerPassportPhoto', 'coOwnerSourceOfFunds', 'privacyPolicy', 'termsCondition', 'cookiePolicy']
    }
  ],
  agent: [
    {
      label: 'Agent Information',
      fields: ['fullName', 'businessName', 'isRegistered', 'registrationNumber', 'apartmentsSold', 'highestValue', 'phoneNumber', 'officialEmail', 'confirmOfficialEmail', 'password', 'confirmPassword']
    },
    {
      label: 'Documentation',
      fields: ['idDocument', 'passportPhoto', 'sourceOfFunds', 'coOwnerIdDocument', 'coOwnerPassportPhoto', 'coOwnerSourceOfFunds', 'privacyPolicy', 'termsCondition', 'cookiePolicy']
    }
  ]
};

/**
 * Get step configuration for a signup type
 */
export const getStepConfig = (type: SignupType, step: number) => {
  const steps = SIGNUP_STEPS[type];
  return steps[step - 1] || steps[0];
};

/**
 * Get total number of steps for a signup type
 */
export const getTotalSteps = (type: SignupType): number => {
  return SIGNUP_STEPS[type].length;
};

/**
 * Check if current step has all required fields filled
 */
export const isStepComplete = (
  type: SignupType,
  step: number,
  formData: Record<string, unknown>
): boolean => {
  const stepConfig = getStepConfig(type, step);
  return stepConfig.fields.every((field) => {
    const value = formData[field];
    if (field === 'coOwners' && Array.isArray(value)) {
      return value.length > 0;
    }
    if (typeof value === 'boolean') return true;
    if (value instanceof File) return true;
    return value !== '' && value !== null && value !== undefined;
  });
};
