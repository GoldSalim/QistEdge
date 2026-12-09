import { create } from 'zustand';

interface UIState {
  isMobileMenuOpen: boolean;
  activeSection: string;
  isSubmitting: boolean;
  submitSuccess: boolean;
  toggleMobileMenu: () => void;
  setActiveSection: (section: string) => void;
  setSubmitting: (status: boolean) => void;
  setSubmitSuccess: (status: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  activeSection: 'home',
  isSubmitting: false,
  submitSuccess: false,
  toggleMobileMenu: () => set((state) => ({ 
    isMobileMenuOpen: !state.isMobileMenuOpen 
  })),
  setActiveSection: (section) => set({ activeSection: section }),
  setSubmitting: (status) => set({ isSubmitting: status }),
  setSubmitSuccess: (status) => set({ submitSuccess: status }),
}));