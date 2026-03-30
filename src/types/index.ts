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
  name: string;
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
  expiresAt: number;
}

export interface QueueState {
  inQueue: boolean;
  position: number | null;
  estimatedWaitTime: number | null;
  status: 'idle' | 'waiting' | 'turn_active' | 'expired';
}

export interface Coupon {
  code: string;
  discountPercentage: number;
}