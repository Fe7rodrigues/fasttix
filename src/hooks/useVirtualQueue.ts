import { useEffect } from 'react';
import { useQueueStore } from '../store/useQueueStore';

export const useVirtualQueue = () => {
  const { inQueue, status, position, estimatedWaitTime, activateTurn, updateQueueStatus } = useQueueStore();

  useEffect(() => {
    if (!inQueue || status !== 'waiting') return;

    // Simulação de Polling. Em produção, isso será substituído por uma chamada real à API
    // ou por uma conexão WebSocket dentro do service de mensageria.
    const interval = setInterval(() => {
      if (position === null || position <= 0) return;
      
      // Simula o avanço da fila (remove de 1 a 5 posições a cada ciclo)
      const decrement = Math.floor(Math.random() * 5) + 1;
      const newPosition = position - decrement;
      
      // Calcula o tempo estimado: 1 minuto para cada 10 posições restantes (simulação)
      const newEstimatedTime = Math.max(1, Math.floor(newPosition / 10));

      if (newPosition <= 0) {
        clearInterval(interval);
        activateTurn();
      } else {
        updateQueueStatus(newPosition, newEstimatedTime);
      }
    }, 5000); // Executa o polling a cada 5 segundos

    return () => clearInterval(interval);
  }, [inQueue, status, position, activateTurn, updateQueueStatus]);

  return {
    inQueue,
    status,
    position,
    estimatedWaitTime,
  };
};