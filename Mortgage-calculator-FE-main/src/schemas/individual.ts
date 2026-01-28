import { z } from 'zod';

export const individualSchema = z.object({
  // Personal information
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  userEmail: z.string().email({ message: 'Invalid email address' }), // NOSONAR
  confirmEmail: z.string().email({ message: 'Invalid email address' }), // NOSONAR
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['male', 'female', 'other'], { message: 'Please select a gender' }),
  houseAddress: z.string().min(1, 'House address is required'),
  phoneNumber: z.string().min(7, 'Invalid phone number'),
  alternativeEmail: z.string().email({ message: 'Invalid email address' }).optional().or(z.literal('')), // NOSONAR
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
  referral: z.string().min(1, 'Referral is required'),
  
  // Employment details
  companyName: z.string().min(1, 'Company name is required'),
  industry: z.string().min(1, 'Industry is required'),
  
  // Documentation
  sourceOfFunds: z.string().min(1, 'Source of funds is required'),
  
  // Policies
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

export type IndividualFormData = z.infer<typeof individualSchema>;
