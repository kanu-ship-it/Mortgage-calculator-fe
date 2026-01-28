import { create } from 'zustand';
import type { IndividualFormData } from '../types/individual';
import { individualFormInitial } from '../types/individual';

type IndividualStore = {
  formData: IndividualFormData;
  currentStep: number;
  errors: Record<string, string>;
  setForm: (patch: Partial<IndividualFormData>) => void;
  setStep: (step: number) => void;
  setErrors: (errors: Record<string, string>) => void;
  clearErrors: () => void;
  reset: () => void;
};

export const useIndividualStore = create<IndividualStore>((set) => ({
  formData: individualFormInitial,
  currentStep: 1,
  errors: {},
  setForm: (patch: Partial<IndividualFormData>) =>
    set((state) => ({ formData: { ...state.formData, ...patch } })),
  setStep: (step: number) => set({ currentStep: step }),
  setErrors: (errors: Record<string, string>) => set({ errors }),
  clearErrors: () => set({ errors: {} }),
  reset: () => set({ formData: individualFormInitial, currentStep: 1, errors: {} })
}));
