import { z } from 'zod';

export const agentSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  businessName: z.string().optional().or(z.literal('')),
  isRegistered: z.string().optional().or(z.literal('')),
  registrationNumber: z.string().optional().or(z.literal('')),
  apartmentsSold: z.string().optional().or(z.literal('')),
  highestValue: z.string().optional().or(z.literal('')),
  phoneNumber: z.string().min(7, 'Phone number must be at least 7 digits'),
  officialEmail: z.string().email({ message: 'Invalid email address' }), // NOSONAR
  confirmOfficialEmail: z.string().email({ message: 'Invalid email address' }), // NOSONAR
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
  sourceOfFunds: z.string().optional().or(z.literal('')),
  coOwnerSourceOfFunds: z.string().optional().or(z.literal('')),
  privacyPolicy: z.string().refine(s => s === 'true' || s === '1' || s === 'on', { message: 'You must accept the privacy policy' }),
  termsCondition: z.string().refine(s => s === 'true' || s === '1' || s === 'on', { message: 'You must accept the terms and conditions' }),
  cookiePolicy: z.string().refine(s => s === 'true' || s === '1' || s === 'on', { message: 'You must accept the cookie policy' })
}).refine(data => data.officialEmail === data.confirmOfficialEmail, {
  message: 'Emails must match',
  path: ['confirmOfficialEmail']
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords must match',
  path: ['confirmPassword']
});

export type AgentSchema = z.infer<typeof agentSchema>;
