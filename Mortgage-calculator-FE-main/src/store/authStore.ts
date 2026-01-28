import { create } from 'zustand';
import type { LoginFormData } from '../types/auth';
import { loginFormInitial } from '../types/auth';

type AuthStore = {
  formData: LoginFormData;
  errors: Record<string, string>;
  isLoading: boolean;
  isAuthenticated: boolean;
  setForm: (patch: Partial<LoginFormData>) => void;
  setErrors: (errors: Record<string, string>) => void;
  clearErrors: () => void;
  setLoading: (loading: boolean) => void;
  setAuthenticated: (authenticated: boolean) => void;
  reset: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  formData: loginFormInitial,
  errors: {},
  isLoading: false,
  isAuthenticated: false,
  setForm: (patch: Partial<LoginFormData>) =>
    set((state) => ({ formData: { ...state.formData, ...patch } })),
  setErrors: (errors: Record<string, string>) => set({ errors }),
  clearErrors: () => set({ errors: {} }),
  setLoading: (loading: boolean) => set({ isLoading: loading }),
  setAuthenticated: (authenticated: boolean) => set({ isAuthenticated: authenticated }),
  reset: () => set({ formData: loginFormInitial, errors: {}, isLoading: false, isAuthenticated: false })
}));
