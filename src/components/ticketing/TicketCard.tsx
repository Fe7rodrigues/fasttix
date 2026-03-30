'use client';

import { useState, memo } from 'react';
import { TicketBatch } from '@/types';
import { useTicketStore } from '@/store/useTicketStore';
import { formatCurrency } from '@/utils/formatCurrency';
import { Button } from '@/components/common/Button';

interface TicketCardProps {
  batch: TicketBatch;
}

// React.memo evita re-renderizações se as props (batch) não mudarem
export const TicketCard = memo(function TicketCard({ batch }: TicketCardProps) {
  const [quantity, setQuantity] = useState(1);
  
  // A extração estrita da função garante estabilidade de referência no Zustand
  const addToCart = useTicketStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart({
      batchId: batch.id,
      eventId: batch.eventId,
      name: batch.name,
      price: batch.price,
      quantity: quantity,
    });
    setQuantity(1);
  };

  const isSoldOut = batch.availableQuantity === 0;

  return (
    <div className="bg-white border rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
      <div>
        <h3 className="text-lg font-bold text-gray-900">{batch.name}</h3>
        <p className="text-blue-600 font-semibold text-xl">{formatCurrency(batch.price)}</p>
        <p className="text-sm text-gray-500 mt-1">
          {isSoldOut ? 'Esgotado' : `${batch.availableQuantity} disponíveis`}
        </p>
      </div>

      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className="flex items-center border rounded-lg overflow-hidden">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={isSoldOut || quantity <= 1}
            className="px-3 py-2 bg-gray-50 hover:bg-gray-100 disabled:opacity-50 text-gray-700 font-medium transition-colors"
          >
            -
          </button>
          <span className="px-4 py-2 text-center w-12 text-gray-900 font-medium bg-white">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(Math.min(batch.availableQuantity, quantity + 1))}
            disabled={isSoldOut || quantity >= batch.availableQuantity}
            className="px-3 py-2 bg-gray-50 hover:bg-gray-100 disabled:opacity-50 text-gray-700 font-medium transition-colors"
          >
            +
          </button>
        </div>
        
        <Button 
          onClick={handleAddToCart} 
          disabled={isSoldOut}
          className="flex-1 sm:flex-none"
        >
          {isSoldOut ? 'Esgotado' : 'Adicionar'}
        </Button>
      </div>
    </div>
  );
});