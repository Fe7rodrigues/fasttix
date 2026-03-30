'use client';

import { useEffect, useRef } from 'react';

export const MovingBackground = () => {
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      if (blobRef.current) {
        // Faz o orbe central seguir o mouse com um leve atraso (lag) para suavidade
        blobRef.current.animate(
          {
            left: `${clientX}px`,
            top: `${clientY}px`,
          },
          { duration: 3000, fill: 'forwards' }
        );
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-slate-950">
      {/* Orbe que segue o mouse (Blur Roxo) */}
      <div
        ref={blobRef}
        className="absolute w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] opacity-60 mix-blend-screen translate-x-[-50%] translate-y-[-50%]"
      />

      {/* Orbe Flutuante Automático 1 (Azul - Canto Superior Direito) */}
      <div className="absolute w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[100px] opacity-70 animate-[blob-float_15s_ease-in-out_infinite] top-[-10%] right-[-10%]" />

      {/* Orbe Flutuante Automático 2 (Ciano - Canto Inferior Esquerdo) */}
      <div className="absolute w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[90px] opacity-50 animate-[blob-float_20s_ease-in-out_infinite_altern] bottom-[-5%] left-[-5%]" />
      
      {/* Textura de ruído sutil para realismo */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.015] mix-blend-overlay" />
    </div>
  );
};