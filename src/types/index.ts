export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  imageUrl: string;
  description: string;
}

export interface TicketBatch {
  id: string;
  eventId: string;
  name: string; // Exemplo: "Lote 1", "Área VIP"
  price: number;
  availableQuantity: number;
}

export interface CartItem {
  id: string;
  batchId: string;
  eventId: string;
  name: string;
  price: number;
  quantity: number;
  expiresAt: number; // Timestamp em milissegundos para o "Cart Lock"
}

export interface QueueState {
  inQueue: boolean;
  position: number | null;
  estimatedWaitTime: number | null; // Tempo em minutos
  status: 'idle' | 'waiting' | 'turn_active' | 'expired';
}