import { useTicketStore } from '@/store/useTicketStore';
import { formatCurrency } from '@/utils/formatCurrency';
import { Trash2 } from 'lucide-react';

export const OrderSummary = () => {
  const { cart, removeFromCart } = useTicketStore();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 border border-dashed rounded-lg">
        Seu carrinho está vazio.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {cart.map((item) => (
        <div key={item.id} className="flex justify-between items-center gap-4 bg-white p-3 rounded-lg border">
          <div>
            <p className="font-medium text-gray-900">{item.name}</p>
            <p className="text-sm text-gray-500">Qtd: {item.quantity}</p>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-semibold text-blue-600">
              {formatCurrency(item.price * item.quantity)}
            </p>
            <button 
              onClick={() => removeFromCart(item.id)}
              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"
              title="Remover item"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
      
      <div className="border-t pt-4 mt-6 flex justify-between items-center font-bold text-lg text-gray-950">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>
    </div>
  );
};