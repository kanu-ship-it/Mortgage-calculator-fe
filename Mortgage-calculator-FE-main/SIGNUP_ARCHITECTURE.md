# Signup Forms Architecture Documentation

## Overview
This document outlines the centralized, scalable architecture for all signup forms in the TEHCOOP application. The architecture follows best practices using Zod for validation, Zustand for state management, and centralized utilities.

## Architecture Components

### 1. Type Definitions (`src/types/`)
Type definitions for form data are centralized in the `types/` directory:
- `individual.ts` - Individual signup form types
- `corporate.ts` - Corporate signup form types  
- `jointOwner.ts` - Joint owner signup form types with co-owner management
- `agent.ts` - Agent signup form types

Each type file exports:
- `FormData` interface - Complete type definition
- `formInitial` constant - Default initial state

### 2. Zod Schemas (`src/schemas/`)
Validation schemas using Zod are defined in the `schemas/` directory:
- `individual.ts` - Validation rules for individual signup
- `corporate.ts` - Validation rules for corporate signup
- `jointOwner.ts` - Validation rules for joint owner signup
- `agent.ts` - Validation rules for agent signup

#### Schema Features:
- Field-level validation with custom error messages
- Email matching validation (email vs confirmEmail)
- Password matching validation (password vs confirmPassword)
- Optional fields with proper handling
- Type inference for TypeScript

Example:
```typescript
export const individualSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  userEmail: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  // ...more fields
}).refine(data => data.userEmail === data.confirmEmail, {
  message: 'Emails must match',
  path: ['confirmEmail']
});
```

### 3. Zustand Stores (`src/store/`)
State management using Zustand for each signup type:
- `individualStore.ts`
- `corporateStore.ts`
- `jointOwnerStore.ts`
- `agentStore.ts`

#### Store Structure:
Each store provides:
- `formData` - Current form state
- `currentStep` - Current step in multi-step forms
- `errors` - Validation errors object
- `setForm(patch)` - Update form data
- `setStep(step)` - Change current step
- `setErrors(errors)` - Set validation errors
- `clearErrors()` - Clear all errors
- `reset()` - Reset to initial state

Additional for joint owner store:
- `addCoOwner(coOwner)` - Add a co-owner
- `removeCoOwner(id)` - Remove a co-owner
- `updateCoOwner(id, updates)` - Update co-owner data

Example usage:
```typescript
const {
  formData,
  currentStep,
  errors,
  setForm,
  setErrors,
  reset
} = useIndividualStore();

// Update form data
setForm({ firstName: 'John' });

// Set validation errors
setErrors({ email: 'Email is required' });
```

### 4. Validation Utilities (`src/lib/validation.ts`)
Centralized validation helper functions:

#### Key Functions:
- `validateForm(schema, data)` - Validate entire form against Zod schema
- `validateField(schema, fieldName, value)` - Validate single field
- `getFieldError(errors, fieldName)` - Get error for specific field
- `hasErrors(errors)` - Check if any errors exist
- `createFormData(data, fileFields)` - Create FormData for file uploads
- `checkPasswordStrength(password)` - Password strength validation
- `formatPhoneNumber(phoneNumber)` - Format phone numbers
- `parseDate(dateString)` - Parse and format dates

Example:
```typescript
import { validateForm, getFieldError } from '../../lib/validation';

// Validate form
const { success, errors, data } = validateForm(individualSchema, formData);

if (!success) {
  setErrors(errors);
  return;
}

// Get specific field error
const emailError = getFieldError(errors, 'userEmail');
```

### 5. Signup Configuration (`src/lib/signupConfig.ts`)
Centralized configuration for all signup types:

#### Exports:
- `API_ENDPOINTS` - API endpoints for each signup type
- `SIGNUP_SCHEMAS` - Schema mapping
- `FILE_FIELDS` - File field names for each type
- `SIGNUP_STEPS` - Step configuration for multi-step forms
- `getStepConfig(type, step)` - Get step configuration
- `getTotalSteps(type)` - Get total number of steps
- `isStepComplete(type, step, formData)` - Check step completion

Example:
```typescript
import { API_ENDPOINTS, FILE_FIELDS, SIGNUP_STEPS } from '../../lib/signupConfig';

// Get API endpoint
const endpoint = API_ENDPOINTS.individual;

// Get file fields for FormData creation
const fileFields = FILE_FIELDS.individual;

// Get step configuration
const stepConfig = SIGNUP_STEPS.individual[0];
```

## Form Implementation Pattern

### Component Structure:
```typescript
import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIndividualStore } from '../../store/individualStore';
import { individualSchema } from '../../schemas/individual';
import { validateForm, getFieldError, hasErrors } from '../../lib/validation';

const SignupForm: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  
  const {
    formData,
    currentStep,
    errors,
    setForm,
    setStep,
    setErrors,
    clearErrors,
    reset
  } = useIndividualStore();

  // Handle input changes
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setForm({ [name]: type === 'checkbox' ? checked : value });
    
    // Clear field error on change
    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  }, [setForm, errors, setErrors]);

  // Handle form submission
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const { success, errors: validationErrors } = validateForm(individualSchema, formData);
    
    if (!success) {
      setErrors(validationErrors);
      return;
    }
    
    // Submit to API
    try {
      const fd = createFormData(formData, FILE_FIELDS.individual);
      await submitSignup(fd);
      reset();
      navigate('/');
    } catch (error) {
      setErrors({ general: 'Submission failed' });
    }
  }, [formData, setErrors, reset, navigate]);

  return (
    <form onSubmit={handleSubmit}>
      {/* Error display */}
      {hasErrors(errors) && (
        <div className="error-banner">
          <ul>
            {Object.entries(errors).map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </div>
      )}
      
      {/* Form fields with validation */}
      <input
        name="firstName"
        value={formData.firstName}
        onChange={handleInputChange}
        className={getFieldError(errors, 'firstName') ? 'border-red-500' : ''}
      />
      {getFieldError(errors, 'firstName') && (
        <p className="error">{getFieldError(errors, 'firstName')}</p>
      )}
      
      <button type="submit">Submit</button>
    </form>
  );
};
```

## Benefits of This Architecture

### 1. **Centralization**
- Single source of truth for types, validation, and utilities
- Reduced code duplication
- Easier maintenance and updates

### 2. **Type Safety**
- Full TypeScript support
- Type inference from Zod schemas
- Compile-time error checking

### 3. **Validation**
- Consistent validation across all forms
- Clear, user-friendly error messages
- Field-level and form-level validation

### 4. **State Management**
- Predictable state updates
- Easy to test and debug
- Persisted state during multi-step flows

### 5. **Scalability**
- Easy to add new signup types
- Reusable components and utilities
- Clear separation of concerns

### 6. **Developer Experience**
- Clear patterns to follow
- Reduced boilerplate
- Better code organization

## Adding a New Signup Type

To add a new signup type, follow these steps:

### 1. Create Type Definition
```typescript
// src/types/newType.ts
export interface NewTypeFormData {
  field1: string;
  field2: number;
  // ...
}

export const newTypeFormInitial: NewTypeFormData = {
  field1: '',
  field2: 0,
  // ...
};
```

### 2. Create Zod Schema
```typescript
// src/schemas/newType.ts
import { z } from 'zod';

export const newTypeSchema = z.object({
  field1: z.string().min(1, 'Field 1 is required'),
  field2: z.number().min(0, 'Field 2 must be positive'),
  // ...
});
```

### 3. Create Zustand Store
```typescript
// src/store/newTypeStore.ts
import { create } from 'zustand';
import type { NewTypeFormData } from '../types/newType';
import { newTypeFormInitial } from '../types/newType';

type NewTypeStore = {
  formData: NewTypeFormData;
  errors: Record<string, string>;
  setForm: (patch: Partial<NewTypeFormData>) => void;
  setErrors: (errors: Record<string, string>) => void;
  clearErrors: () => void;
  reset: () => void;
};

export const useNewTypeStore = create<NewTypeStore>((set) => ({
  formData: newTypeFormInitial,
  errors: {},
  setForm: (patch) => set((state) => ({ formData: { ...state.formData, ...patch } })),
  setErrors: (errors) => set({ errors }),
  clearErrors: () => set({ errors: {} }),
  reset: () => set({ formData: newTypeFormInitial, errors: {} })
}));
```

### 4. Update Signup Configuration
```typescript
// src/lib/signupConfig.ts
// Add to API_ENDPOINTS
export const API_ENDPOINTS = {
  // ...existing
  newType: '/api/signup/new-type',
};

// Add to SIGNUP_SCHEMAS
export const SIGNUP_SCHEMAS = {
  // ...existing
  newType: newTypeSchema,
};

// Add to FILE_FIELDS
export const FILE_FIELDS = {
  // ...existing
  newType: ['document1', 'document2'],
};
```

### 5. Create Component
Use the pattern shown in "Form Implementation Pattern" above.

## Testing Strategy

### Unit Tests
- Test validation schemas with valid/invalid data
- Test store actions and state updates
- Test utility functions

### Integration Tests
- Test form submission flow
- Test multi-step navigation
- Test error handling

### Example Test:
```typescript
import { individualSchema } from '../schemas/individual';

describe('Individual Schema', () => {
  it('should validate valid data', () => {
    const validData = {
      firstName: 'John',
      lastName: 'Doe',
      userEmail: 'john@example.com',
      confirmEmail: 'john@example.com',
      // ...
    };
    
    const result = individualSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
  
  it('should reject mismatched emails', () => {
    const invalidData = {
      userEmail: 'john@example.com',
      confirmEmail: 'jane@example.com',
      // ...
    };
    
    const result = individualSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
```

## Best Practices

1. **Always use validation** before submitting forms
2. **Clear errors** when user starts typing in a field
3. **Show user-friendly error messages** at both field and form level
4. **Use callbacks** (useCallback) for handler functions to optimize performance
5. **Reset form state** after successful submission
6. **Handle API errors gracefully** and show appropriate messages
7. **Use TypeScript** for type safety throughout
8. **Test validation logic** thoroughly
9. **Keep stores focused** - one store per signup type
10. **Centralize common logic** in utilities

## Troubleshooting

### Common Issues:

1. **Validation not working**
   - Ensure schema matches form data structure
   - Check that zod is properly installed
   - Verify error handling in component

2. **State not updating**
   - Ensure using store setters correctly
   - Check for immutability issues
   - Verify Zustand setup

3. **Type errors**
   - Ensure types are imported correctly
   - Check type definitions match schemas
   - Verify FormData casting

## Conclusion

This architecture provides a solid foundation for scalable, maintainable signup forms. By following these patterns and best practices, new signup types can be added easily while maintaining consistency and code quality across the application.
