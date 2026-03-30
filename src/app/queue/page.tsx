'use client';

import { useEffect } from 'react';
import { QueueStatus } from '@/components/queue/QueueStatus';
import { useQueueStore } from '@/store/useQueueStore';

export default function QueuePage() {
  const joinQueue = useQueueStore((state) => state.joinQueue);
  const inQueue = useQueueStore((state) => state.inQueue);

  // Efeito para colocar o usuário na fila automaticamente ao acessar a rota
  useEffect(() => {
    if (!inQueue) {
      // Pequeno atraso simulando a negociação inicial com o servidor
      const timer = setTimeout(() => {
        joinQueue();
      }, 800);
      
      return () => clearTimeout(timer);
    }
  }, [inQueue, joinQueue]);

  return (
    <div className="max-w-3xl mx-auto py-8 sm:py-12 px-4 animate-in fade-in duration-500">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Sala de Espera</h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Devido à altíssima demanda por este evento, você foi direcionado para nossa sala de espera virtual. 
          Isso garante uma experiência de compra justa e um ambiente estável para todos.
        </p>
      </div>
      
      <QueueStatus />
    </div>
  );
}