import { create } from 'zustand';
import type { CorporateFormData } from '../types/corporate';
import { corporateFormInitial } from '../types/corporate';

type CorporateStore = {
  formData: CorporateFormData;
  currentStep: number;
  errors: Record<string, string>;
  setForm: (patch: Partial<CorporateFormData>) => void;
  setStep: (step: number) => void;
  setErrors: (errors: Record<string, string>) => void;
  clearErrors: () => void;
  reset: () => void;
};

export const useCorporateStore = create<CorporateStore>((set) => ({
  formData: corporateFormInitial,
  currentStep: 1,
  errors: {},
  setForm: (patch: Partial<CorporateFormData>) =>
    set((state) => ({ formData: { ...state.formData, ...patch } })),
  setStep: (step: number) => set({ currentStep: step }),
  setErrors: (errors: Record<string, string>) => set({ errors }),
  clearErrors: () => set({ errors: {} }),
  reset: () => set({ formData: corporateFormInitial, currentStep: 1, errors: {} })
}));
