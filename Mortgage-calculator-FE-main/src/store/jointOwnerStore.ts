import { create } from 'zustand';
import type { JointOwnerFormData, CoOwner } from '../types/jointOwner';
import { jointOwnerFormInitial } from '../types/jointOwner';

type JointOwnerStore = {
  formData: JointOwnerFormData;
  currentStep: number;
  errors: Record<string, string>;
  setForm: (patch: Partial<JointOwnerFormData>) => void;
  setStep: (step: number) => void;
  addCoOwner: (coOwner: CoOwner) => void;
  removeCoOwner: (id: string) => void;
  updateCoOwner: (id: string, updates: Partial<CoOwner>) => void;
  setErrors: (errors: Record<string, string>) => void;
  clearErrors: () => void;
  reset: () => void;
};

export const useJointOwnerStore = create<JointOwnerStore>((set) => ({
  formData: jointOwnerFormInitial,
  currentStep: 1,
  errors: {},
  setForm: (patch: Partial<JointOwnerFormData>) =>
    set((state) => ({ formData: { ...state.formData, ...patch } })),
  setStep: (step: number) => set({ currentStep: step }),
  addCoOwner: (coOwner: CoOwner) =>
    set((state) => ({
      formData: { ...state.formData, coOwners: [...state.formData.coOwners, coOwner] }
    })),
  removeCoOwner: (id: string) =>
    set((state) => ({
      formData: {
        ...state.formData,
        coOwners: state.formData.coOwners.filter((co) => co.id !== id)
      }
    })),
  updateCoOwner: (id: string, updates: Partial<CoOwner>) =>
    set((state) => ({
      formData: {
        ...state.formData,
        coOwners: state.formData.coOwners.map((co) =>
          co.id === id ? { ...co, ...updates } : co
        )
      }
    })),
  setErrors: (errors: Record<string, string>) => set({ errors }),
  clearErrors: () => set({ errors: {} }),
  reset: () => set({ formData: jointOwnerFormInitial, currentStep: 1, errors: {} })
}));
