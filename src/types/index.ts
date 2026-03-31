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

export interface Coupon {
  code: string;
  discountPercentage: number;
}

export interface User {
  id: string;
  firstName: string;
  email: string;
  cpf: string;
  phone: string;
  cep: string;
  address: string;
  addressNumber: string; // Novo campo específico para o número
}

export interface Order {
  id: string;
  reservationId: string;
  finalTotal: number;
  items: Array<{
    batchId: string;
    name: string;
    quantity: number;
    nominalUserCpf?: string;
  }>;
}