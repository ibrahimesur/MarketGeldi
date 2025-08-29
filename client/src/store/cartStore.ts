import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  sessionId: string;
  
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  generateSessionId: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      isCartOpen: false,
      isCheckoutOpen: false,
      sessionId: '',
      
      setCartOpen: (open: boolean) => set({ isCartOpen: open }),
      setCheckoutOpen: (open: boolean) => set({ isCheckoutOpen: open }),
      generateSessionId: () => set({ sessionId: Math.random().toString(36).substring(2, 15) }),
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ sessionId: state.sessionId }),
    }
  )
);
