import { Clock, AlertTriangle, XCircle } from 'lucide-react';
import { useCartLock } from '@/hooks/useCartLock';

export const CartTimer = () => {
  const { timeLeft, formattedTime, isExpired, hasItems } = useCartLock();

  // Não renderiza nada se o carrinho estiver vazio
  if (!hasItems) return null;

  // Define a cor e ícone baseados no tempo restante (menos de 2 minutos é crítico)
  const isCritical = timeLeft < 2 * 60 * 1000; // 2 minutos em ms
  
  let bgClass = "bg-gray-50 border-gray-200 text-gray-700";
  let icon = <Clock className="h-5 w-5 text-gray-500" />;

  if (isExpired) {
    bgClass = "bg-red-50 border-red-200 text-red-800";
    icon = <XCircle className="h-5 w-5 text-red-600" />;
  } else if (isCritical) {
    bgClass = "bg-amber-50 border-amber-200 text-amber-900";
    icon = <AlertTriangle className="h-5 w-5 text-amber-600 animate-pulse" />;
  }

  return (
    <div className={`border rounded-xl p-4 flex items-start gap-3 shadow-inner ${bgClass}`}>
      {icon}
      <div className="flex-1">
        <h4 className="font-semibold text-sm">Tempo de Reserva</h4>
        {isExpired ? (
          <p className="text-xs">Sua reserva expirou. Os ingressos foram devolvidos ao lote.</p>
        ) : (
          <p className="text-xs">
            Conclua seu pagamento em até <span className="font-bold font-mono text-base">{formattedTime}</span> para garantir seus ingressos.
          </p>
        )}
      </div>
    </div>
  );
};