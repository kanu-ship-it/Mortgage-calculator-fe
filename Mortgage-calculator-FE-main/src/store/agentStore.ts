import { create } from 'zustand';
import type { AgentFormData } from '../types/agent';
import { agentFormInitial } from '../types/agent';

type AgentStore = {
  formData: AgentFormData;
  currentStep: number;
  errors: Record<string, string>;
  setForm: (patch: Partial<AgentFormData>) => void;
  setStep: (step: number) => void;
  setErrors: (errors: Record<string, string>) => void;
  clearErrors: () => void;
  reset: () => void;
};

export const useAgentStore = create<AgentStore>((set) => ({
  formData: agentFormInitial,
  currentStep: 1,
  errors: {},
  setForm: (patch: Partial<AgentFormData>) =>
    set((state) => ({ formData: { ...state.formData, ...patch } })),
  setStep: (step: number) => set({ currentStep: step }),
  setErrors: (errors: Record<string, string>) => set({ errors }),
  clearErrors: () => set({ errors: {} }),
  reset: () => set({ formData: agentFormInitial, currentStep: 1, errors: {} })
}));
