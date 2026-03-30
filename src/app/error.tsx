'use client';

import { useEffect } from 'react';
import { Button } from '@/components/common/Button';
import { AlertTriangle } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Em um ambiente de produção, este erro seria enviado para serviços como Sentry ou DataDog
    console.error('Erro capturado pelo Error Boundary:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-in fade-in">
      <AlertTriangle className="h-16 w-16 text-red-500 mb-6" />
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Algo deu errado!</h2>
      <p className="text-gray-600 max-w-md mb-8">
        Ocorreu um erro inesperado na interface. Nossa equipe técnica já foi notificada.
        Por favor, tente recarregar a página.
      </p>
      <Button onClick={() => reset()} variant="primary">
        Tentar novamente
      </Button>
    </div>
  );
}