import { create } from 'zustand';
import { CartItem } from '../types';

interface TicketStore {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'id' | 'expiresAt'>) => void;
  removeFromCart: (id: string) => void;
  clearExpiredItems: () => void;
  clearCart: () => void;
}

// 10 minutos convertidos em milissegundos
const CART_LOCK_TIME_MS = 10 * 60 * 1000; 

export const useTicketStore = create<TicketStore>((set) => ({
  cart: [],
  
  addToCart: (item) => set((state) => {
    const newItem: CartItem = {
      ...item,
      id: crypto.randomUUID(), // Gera um ID único para o item no carrinho
      expiresAt: Date.now() + CART_LOCK_TIME_MS,
    };
    return { cart: [...state.cart, newItem] };
  }),

  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter((item) => item.id !== id),
  })),

  clearExpiredItems: () => set((state) => {
    const now = Date.now();
    return {
      cart: state.cart.filter((item) => item.expiresAt > now),
    };
  }),

  clearCart: () => set({ cart: [] }),
}));