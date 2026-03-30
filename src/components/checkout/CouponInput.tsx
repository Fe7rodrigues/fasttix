import { useState } from 'react';
import { Tag, CheckCircle, XCircle } from 'lucide-react';
import { useTicketStore } from '@/store/useTicketStore';

export const CouponInput = () => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const { coupon, applyCoupon, removeCoupon } = useTicketStore();

  const handleApply = () => {
    setError('');
    if (!inputValue.trim()) return;

    const isValid = applyCoupon(inputValue);
    if (!isValid) {
      setError('Cupom inválido ou expirado.');
    } else {
      setInputValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleApply();
    }
  };

  if (coupon) {
    return (
      <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-4 flex items-center justify-between shadow-[0_0_15px_rgba(16,185,129,0.1)]">
        <div className="flex items-center gap-3">
          <CheckCircle className="h-5 w-5 text-emerald-400" />
          <div>
            <p className="text-sm font-medium text-emerald-300">Cupom aplicado com sucesso!</p>
            <p className="text-xs text-emerald-400/70 font-mono mt-0.5">{coupon.code} (-{coupon.discountPercentage}%)</p>
          </div>
        </div>
        <button 
          onClick={removeCoupon}
          className="text-emerald-400/60 hover:text-emerald-300 text-sm font-medium transition-colors"
        >
          Remover
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Tag className="h-4 w-4 text-slate-500" />
          </div>
          <input
            type="text"
            placeholder="Código de desconto (ex: FAST10)"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value.toUpperCase())}
            onKeyDown={handleKeyDown}
            className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block pl-10 p-2.5 placeholder-slate-500 transition-colors"
          />
        </div>
        <button
          onClick={handleApply}
          disabled={!inputValue.trim()}
          className="px-4 py-2.5 bg-slate-800 text-slate-200 text-sm font-medium rounded-lg hover:bg-slate-700 border border-slate-700 hover:border-slate-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Aplicar
        </button>
      </div>
      {error && (
        <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-top-1">
          <XCircle className="h-3.5 w-3.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};