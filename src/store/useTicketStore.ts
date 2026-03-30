import { create } from 'zustand';
import { CartItem, Coupon } from '../types';

interface TicketStore {
  cart: CartItem[];
  coupon: Coupon | null;
  addToCart: (item: Omit<CartItem, 'id' | 'expiresAt'>) => void;
  removeFromCart: (id: string) => void;
  clearExpiredItems: () => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const CART_LOCK_TIME_MS = 10 * 60 * 1000; 

export const useTicketStore = create<TicketStore>((set) => ({
  cart: [],
  coupon: null,
  
  addToCart: (item) => set((state) => {
    const newItem: CartItem = {
      ...item,
      id: crypto.randomUUID(),
      expiresAt: Date.now() + CART_LOCK_TIME_MS,
    };
    return { cart: [...state.cart, newItem] };
  }),

  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter((item) => item.id !== id),
  })),

  clearExpiredItems: () => set((state) => {
    const now = Date.now();
    const activeItems = state.cart.filter((item) => item.expiresAt > now);
    // Se o carrinho esvaziar por expiração, removemos o cupom também
    return {
      cart: activeItems,
      coupon: activeItems.length === 0 ? null : state.coupon,
    };
  }),

  clearCart: () => set({ cart: [], coupon: null }),

  applyCoupon: (code: string) => {
    // Mock de validação no Front-end. Em produção, isso chamaria a API.
    const normalizedCode = code.trim().toUpperCase();
    if (normalizedCode === 'FAST10') {
      set({ coupon: { code: normalizedCode, discountPercentage: 10 } });
      return true;
    }
    return false;
  },

  removeCoupon: () => set({ coupon: null }),
}));