import { useTicketStore } from '@/store/useTicketStore';
import { formatCurrency } from '@/utils/formatCurrency';
import { Trash2 } from 'lucide-react';

export const OrderSummary = () => {
  const { cart, removeFromCart, coupon } = useTicketStore();
  
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = coupon ? (subtotal * coupon.discountPercentage) / 100 : 0;
  const total = subtotal - discountAmount;

  if (cart.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500 border border-slate-800 border-dashed rounded-lg bg-slate-900/30">
        Seu carrinho está vazio.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Lista de Itens */}
      <div className="space-y-3">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800 shadow-sm transition-all hover:border-slate-700">
            <div>
              <p className="font-medium text-slate-200">{item.name}</p>
              <p className="text-sm text-slate-500 mt-1">Quantidade: {item.quantity}</p>
            </div>
            <div className="flex items-center gap-4">
              <p className="font-semibold text-slate-300">
                {formatCurrency(item.price * item.quantity)}
              </p>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                title="Remover item"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Cálculos Financeiros */}
      <div className="border-t border-slate-800 pt-4 mt-6 space-y-3">
        <div className="flex justify-between items-center text-sm text-slate-400">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        
        {coupon && (
          <div className="flex justify-between items-center text-sm text-emerald-400 animate-in fade-in">
            <span>Desconto ({coupon.code})</span>
            <span>- {formatCurrency(discountAmount)}</span>
          </div>
        )}

        <div className="flex justify-between items-center font-bold text-lg text-slate-100 pt-2 border-t border-slate-800/50">
          <span>Total</span>
          <span className="text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]">
            {formatCurrency(total)}
          </span>
        </div>
      </div>
    </div>
  );
};