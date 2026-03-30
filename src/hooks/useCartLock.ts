import { useState, useEffect } from 'react';
import { useTicketStore } from '../store/useTicketStore';
import { formatTime } from '../utils/timeUtils';

export const useCartLock = () => {
  const cart = useTicketStore((state) => state.cart);
  const clearExpiredItems = useTicketStore((state) => state.clearExpiredItems);
  
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [formattedTime, setFormattedTime] = useState<string>('00:00');

  useEffect(() => {
    if (cart.length === 0) {
      setTimeLeft(0);
      setFormattedTime('00:00');
      return;
    }

    // Identifica o item que irá expirar primeiro no carrinho
    const earliestExpiration = Math.min(...cart.map((item) => item.expiresAt));

    const interval = setInterval(() => {
      const now = Date.now();
      const remaining = earliestExpiration - now;

      if (remaining <= 0) {
        clearInterval(interval);
        clearExpiredItems();
        setTimeLeft(0);
        setFormattedTime('00:00');
      } else {
        setTimeLeft(remaining);
        setFormattedTime(formatTime(remaining));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [cart, clearExpiredItems]);

  return { 
    timeLeft, 
    formattedTime, 
    isExpired: timeLeft <= 0 && cart.length > 0,
    hasItems: cart.length > 0 
  };
};