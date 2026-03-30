import { fetchClient } from './api';
import { Event, TicketBatch, CartItem } from '../types';

/**
 * Interface esperada para o payload de reserva (Checkout).
 */
export interface ReservationPayload {
  items: Array<{
    batchId: string;
    quantity: number;
  }>;
}

export const ticketService = {
  /**
   * Busca a lista de eventos disponíveis.
   */
  async getEvents(): Promise<Event[]> {
    return fetchClient<Event[]>('/events');
  },

  /**
   * Busca os detalhes de um evento específico pelo ID.
   */
  async getEventById(eventId: string): Promise<Event> {
    return fetchClient<Event>(`/events/${eventId}`);
  },

  /**
   * Busca os lotes de ingressos disponíveis para um evento.
   */
  async getBatchesByEvent(eventId: string): Promise<TicketBatch[]> {
    return fetchClient<TicketBatch[]>(`/events/${eventId}/batches`);
  },

  /**
   * Envia os itens do carrinho para o servidor validar e iniciar o "Cart Lock" no Back-end.
   * Em um sistema real de alta concorrência, o Back-end é a fonte da verdade para o timer de 10 minutos.
   */
  async reserveTickets(cartItems: CartItem[]): Promise<{ reservationId: string; expiresAt: string }> {
    // Mapeia os itens do carrinho para o formato esperado pela API
    const payload: ReservationPayload = {
      items: cartItems.map((item) => ({
        batchId: item.batchId,
        quantity: item.quantity,
      })),
    };

    return fetchClient<{ reservationId: string; expiresAt: string }>('/reservations', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
};