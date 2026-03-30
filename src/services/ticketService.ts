import { fetchClient } from './api';
import { Event, TicketBatch, CartItem } from '../types';

export interface ReservationPayload {
  items: Array<{
    batchId: string;
    quantity: number;
  }>;
  couponCode?: string; // Adicionado suporte ao cupom
}

export const ticketService = {
  // ... métodos getEvents, getEventById, getBatchesByEvent permanecem iguais

  async reserveTickets(cartItems: CartItem[], couponCode?: string): Promise<any> {
    const payload: ReservationPayload = {
      items: cartItems.map((item) => ({
        batchId: item.batchId,
        quantity: item.quantity,
      })),
      couponCode: couponCode || undefined,
    };

    // Agora o fetchClient chamará nossa API real rodando no Node.js (POST /api/reservations)
    return fetchClient('/reservations', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
};