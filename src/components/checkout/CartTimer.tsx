import { Clock, AlertTriangle, XCircle } from 'lucide-react';
import { useCartLock } from '@/hooks/useCartLock';

export const CartTimer = () => {
  const { timeLeft, formattedTime, isExpired, hasItems } = useCartLock();

  if (!hasItems) return null;

  const isCritical = timeLeft < 2 * 60 * 1000;
  
  let bgClass = "bg-slate-900/60 border-slate-800 text-slate-300";
  let icon = <Clock className="h-5 w-5 text-blue-400" />;

  if (isExpired) {
    bgClass = "bg-red-900/20 border-red-900/50 text-red-400";
    icon = <XCircle className="h-5 w-5 text-red-500" />;
  } else if (isCritical) {
    bgClass = "bg-amber-900/20 border-amber-900/50 text-amber-400";
    icon = <AlertTriangle className="h-5 w-5 text-amber-500 animate-pulse" />;
  }

  return (
    <div className={`border rounded-xl p-4 flex items-start gap-3 backdrop-blur-sm shadow-lg ${bgClass}`}>
      {icon}
      <div className="flex-1">
        <h4 className="font-semibold text-sm mb-1">Tempo de Reserva</h4>
        {isExpired ? (
          <p className="text-xs opacity-80">Sua reserva expirou. Os ingressos foram devolvidos ao lote.</p>
        ) : (
          <p className="text-xs opacity-80">
            Conclua seu pagamento em até <span className="font-bold font-mono text-base tracking-wider text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">{formattedTime}</span> para garantir seus ingressos.
          </p>
        )}
      </div>
    </div>
  );
};