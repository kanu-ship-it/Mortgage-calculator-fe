import { z } from 'zod';

export const jointOwnerSchema = z.object({
  // Step 1: Primary applicant
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  userEmail: z.string().email({ message: 'Invalid email' }), // NOSONAR
  confirmEmail: z.string().email({ message: 'Invalid email' }), // NOSONAR
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.string().min(1, 'Gender is required'),
  houseAddress: z.string().min(1, 'House address is required'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  alternativeEmail: z.string().optional(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
  referral: z.string().min(1, 'Referral is required'),
  
  // Step 3: Employment
  companyName: z.string().min(1, 'Company name is required'),
  industry: z.string().min(1, 'Industry is required'),
  coOwnerCompanyName: z.string().min(1, 'Co-owner company name is required'),
  coOwnerIndustry: z.string().min(1, 'Co-owner industry is required'),
  
  // Step 4: Documentation
  sourceOfFunds: z.string().min(1, 'Source of funds is required'),
  coOwnerSourceOfFunds: z.string().min(1, 'Co-owner source of funds is required'),
  privacyPolicy: z.boolean().refine(val => val === true, { message: 'You must accept the privacy policy' }),
  termsCondition: z.boolean().refine(val => val === true, { message: 'You must accept the terms and conditions' }),
  cookiePolicy: z.boolean().refine(val => val === true, { message: 'You must accept the cookie policy' })
}).refine(data => data.userEmail === data.confirmEmail, {
  message: 'Emails must match',
  path: ['confirmEmail']
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords must match',
  path: ['confirmPassword']
});

export type JointOwnerFormData = z.infer<typeof jointOwnerSchema>;
