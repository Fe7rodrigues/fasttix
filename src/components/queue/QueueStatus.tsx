'use client';

import Link from 'next/link';
import { Users, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useVirtualQueue } from '@/hooks/useVirtualQueue';
import { Button } from '@/components/common/Button';

export const QueueStatus = () => {
  const { status, position, estimatedWaitTime } = useVirtualQueue();

  if (status === 'idle') {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
        <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">Você não está em nenhuma fila.</h3>
      </div>
    );
  }

  if (status === 'turn_active') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center shadow-sm animate-in zoom-in duration-300">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-green-900 mb-2">Chegou a sua vez!</h2>
        <p className="text-green-700 mb-6">
          Seu acesso foi liberado. Você tem 10 minutos para iniciar sua compra antes que sua sessão na fila expire.
        </p>
        <Link href="/events/evt-123">
          <Button variant="primary" className="w-full sm:w-auto bg-green-600 hover:bg-green-700 border-none">
            Acessar Ingressos
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Você está na fila virtual</h2>
        <p className="text-gray-500 mt-2">
          Por favor, não feche ou atualize esta página. Isso fará com que você perca sua posição atual.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Card de Posição */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-center">
          <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-blue-900 uppercase tracking-wider mb-1">
            Sua Posição
          </p>
          <p className="text-4xl font-black text-blue-700">
            {position?.toLocaleString('pt-BR')}
          </p>
        </div>

        {/* Card de Tempo Estimado */}
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 text-center">
          <Clock className="h-8 w-8 text-amber-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-amber-900 uppercase tracking-wider mb-1">
            Tempo Estimado
          </p>
          <p className="text-4xl font-black text-amber-700">
            {estimatedWaitTime} <span className="text-lg font-medium">min</span>
          </p>
        </div>
      </div>

      <div className="mt-8">
        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden relative">
          <div className="bg-blue-600 h-2.5 rounded-full w-full absolute animate-[pulse_2s_ease-in-out_infinite]" />
        </div>
        <p className="text-xs text-center text-gray-400 mt-3 font-mono">
          Conexão estabelecida. Atualizando status...
        </p>
      </div>
    </div>
  );
};