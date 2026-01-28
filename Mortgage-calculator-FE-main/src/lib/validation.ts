import { z, ZodError } from 'zod';

/**
 * Validate form data against a Zod schema
 * @param schema - Zod schema to validate against
 * @param data - Form data to validate
 * @returns Object with success flag, errors object, and validated data
 */
export const validateForm = <T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: boolean; errors: Record<string, string>; data?: T } => {
  try {
    const validated = schema.parse(data);
    return { success: true, errors: {}, data: validated };
  } catch (error) {
    if (error instanceof ZodError) {
      const errors: Record<string, string> = {};
      error.issues.forEach((err) => {
        const path = err.path.join('.');
        errors[path] = err.message;
      });
      return { success: false, errors };
    }
    return { success: false, errors: { general: 'Validation failed' } };
  }
};

/**
 * Validate a single field against a Zod schema
 * @param schema - Zod schema to validate against
 * @param fieldName - Name of the field to validate
 * @param value - Value to validate
 * @returns Error message or null if valid
 */
export const validateField = <T>(
  schema: z.ZodSchema<T>,
  fieldName: string,
  value: unknown
): string | null => {
  try {
    // Create a partial object with just this field
    const testData = { [fieldName]: value } as unknown;
    schema.parse(testData);
    return null;
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldError = error.issues.find((err) => err.path[0] === fieldName);
      return fieldError?.message || null;
    }
    return null;
  }
};

/**
 * Create FormData object for file uploads
 * @param data - Form data object
 * @param fileFields - Array of field names that contain files
 * @returns FormData object ready for submission
 */
export const createFormData = (
  data: Record<string, unknown>,
  fileFields: string[] = []
): FormData => {
  const formData = new FormData();
  
  Object.entries(data).forEach(([key, value]) => {
    if (fileFields.includes(key) && value instanceof File) {
      formData.append(key, value);
    } else if (value !== null && value !== undefined) {
      const normalized = typeof value === 'object' ? JSON.stringify(value) : String(value);
      formData.append(key, normalized);
    }
  });
  
  return formData;
};

/**
 * Get field error from errors object
 * @param errors - Errors object from validation
 * @param fieldName - Name of the field
 * @returns Error message or undefined
 */
export const getFieldError = (
  errors: Record<string, string>,
  fieldName: string
): string | undefined => {
  return errors[fieldName];
};

/**
 * Check if form has any errors
 * @param errors - Errors object from validation
 * @returns True if there are errors
 */
export const hasErrors = (errors: Record<string, string>): boolean => {
  return Object.keys(errors).length > 0;
};

/**
 * Password strength validator
 * @param password - Password to validate
 * @returns Object with strength level and feedback
 */
export const checkPasswordStrength = (password: string): {
  strength: 'weak' | 'medium' | 'strong';
  feedback: string[];
} => {
  const feedback: string[] = [];
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (password.length < 8) feedback.push('Use at least 8 characters');
  if (!/[a-z]/.test(password)) feedback.push('Include lowercase letters');
  if (!/[A-Z]/.test(password)) feedback.push('Include uppercase letters');
  if (!/\d/.test(password)) feedback.push('Include numbers');
  if (!/[^a-zA-Z0-9]/.test(password)) feedback.push('Include special characters');

  let strength: 'weak' | 'medium' | 'strong' = 'weak';
  if (score > 4) {
    strength = 'strong';
  } else if (score > 2) {
    strength = 'medium';
  }
  return { strength, feedback };
};

/**
 * Format phone number for display
 * @param phoneNumber - Raw phone number
 * @returns Formatted phone number
 */
export const formatPhoneNumber = (phoneNumber: string): string => {
  const cleaned = phoneNumber.replaceAll(/\D/g, '');
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phoneNumber;
};

/**
 * Parse date string to standardized format
 * @param dateString - Date string in various formats
 * @returns ISO date string or original if invalid
 */
export const parseDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    if (!Number.isNaN(date.getTime())) {
      return date.toISOString().split('T')[0];
    }
  } catch {
    return dateString;
  }
  return dateString;
};
