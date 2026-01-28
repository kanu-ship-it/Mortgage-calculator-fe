import { z } from 'zod';

export const corporateSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  registeredNumber: z.string().optional().or(z.literal('')),
  registeredAddress: z.string().optional().or(z.literal('')),
  industry: z.string().optional().or(z.literal('')),
  contactFullName: z.string().min(2, 'Contact full name must be at least 2 characters'),
  designation: z.string().optional().or(z.literal('')),
  yearsInEmployment: z.string().optional().or(z.literal('')),
  officialPhoneNumber: z.string().min(6, 'Phone number must be at least 6 digits'),
  officialEmail: z.string().email({ message: 'Invalid email address' }), // NOSONAR
  confirmEmail: z.string().email({ message: 'Invalid email address' }), // NOSONAR
  alternateOfficialEmail: z.string().email({ message: 'Invalid email address' }).optional().or(z.literal('')), // NOSONAR
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
  sourceOfFunds: z.string().optional().or(z.literal('')),
  privacyPolicy: z.string().refine(s => s === 'true' || s === '1' || s === 'on', { message: 'You must accept the privacy policy' }),
  termsCondition: z.string().refine(s => s === 'true' || s === '1' || s === 'on', { message: 'You must accept the terms and conditions' }),
  cookiePolicy: z.string().refine(s => s === 'true' || s === '1' || s === 'on', { message: 'You must accept the cookie policy' })
}).refine(data => data.officialEmail === data.confirmEmail, {
  message: 'Emails must match',
  path: ['confirmEmail']
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords must match',
  path: ['confirmPassword']
});

export type CorporateSchema = z.infer<typeof corporateSchema>;
