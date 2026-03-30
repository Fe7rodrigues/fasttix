'use client';

import { TicketBatch } from '@/types';
import { TicketCard } from '@/components/ticketing/TicketCard';
import { Calendar, MapPin } from 'lucide-react';

// Mock de dados para simulação da API
const MOCK_EVENT = {
  id: 'evt-123',
  title: 'Festival de Música Tech 2026',
  date: '15 de Novembro de 2026 • 18:00',
  location: 'Arena São Paulo, SP',
  imageUrl: 'https://images.unsplash.com/photo-1540039155732-6761b54cb118?auto=format&fit=crop&q=80&w=1200',
  description: 'O maior festival de música e tecnologia da América Latina. Garanta seu ingresso antes que acabe o tempo de reserva.',
};

const MOCK_BATCHES: TicketBatch[] = [
  { id: 'batch-1', eventId: 'evt-123', name: 'Lote 1 - Pista', price: 150.00, availableQuantity: 50 },
  { id: 'batch-2', eventId: 'evt-123', name: 'Lote 1 - Área VIP', price: 350.00, availableQuantity: 10 },
  { id: 'batch-3', eventId: 'evt-123', name: 'Lote Promocional', price: 90.00, availableQuantity: 0 }, // Exemplo esgotado
];

export default function EventDetailsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Banner e Detalhes do Evento */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200">
        <div 
          className="h-64 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${MOCK_EVENT.imageUrl})` }}
        />
        <div className="p-6 sm:p-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">{MOCK_EVENT.title}</h1>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-6 text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              <span>{MOCK_EVENT.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>{MOCK_EVENT.location}</span>
            </div>
          </div>
          
          <p className="text-gray-700 leading-relaxed max-w-4xl">
            {MOCK_EVENT.description}
          </p>
        </div>
      </div>

      {/* Seção de Ingressos */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Ingressos Disponíveis</h2>
        <div className="space-y-4 max-w-4xl">
          {MOCK_BATCHES.map((batch) => (
            <TicketCard key={batch.id} batch={batch} />
          ))}
        </div>
      </div>
    </div>
  );
}