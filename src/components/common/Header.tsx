'use client';

import Link from 'next/link';
import { Ticket, ShoppingCart, User } from 'lucide-react';
import { useTicketStore } from '@/store/useTicketStore';
import { useCartLock } from '@/hooks/useCartLock';

export const Header = () => {
  const { cart, user } = useTicketStore();
  const { formattedTime, hasItems } = useCartLock();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-slate-950/70 backdrop-blur-md border-b border-slate-800/60 sticky top-0 z-50 supports-[backdrop-filter]:bg-slate-950/40">
      <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo (Esquerda) */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:shadow-[0_0_25px_rgba(59,130,246,0.7)] transition-shadow duration-300">
            <Ticket className="h-5 w-5 text-white" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            Fast<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Tix</span>
          </span>
        </Link>

        {/* Status e Ações (Direita) */}
        <div className="flex items-center gap-5">
          {/* Temporizador do Carrinho */}
          {hasItems && (
            <div className="text-sm text-right hidden sm:block animate-in slide-in-from-right-4 duration-500">
              <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-0.5">Reserva expira em</div>
              <div className="font-mono font-bold text-amber-400 text-base drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]">
                {formattedTime}
              </div>
            </div>
          )}
          
          {/* Ícone do Carrinho */}
          <Link href="/checkout" className="relative group p-2 rounded-full hover:bg-slate-800/80 transition-all duration-300">
            <ShoppingCart className="h-6 w-6 text-slate-300 group-hover:text-blue-400 transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-[0_0_10px_rgba(59,130,246,0.6)] animate-pulse border border-blue-400/30">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Ícone do Perfil / Login - ESTILO PADRONIZADO */}
          <Link 
            href="/account"
            className="group p-2 rounded-full hover:bg-slate-800/80 transition-all duration-300 flex items-center gap-2.5"
            title={user ? `Bem-vindo, ${user.firstName}` : 'Entrar ou Cadastrar'}
          >
            {/* O ícone Lucide React padrão, com cor de estado (verde se logado) */}
            <User className={`h-6 w-6 transition-colors ${user ? 'text-emerald-400 group-hover:text-emerald-300' : 'text-slate-300 group-hover:text-blue-400'}`} />
            {user && (
              <span className="text-sm font-semibold text-slate-200 hidden sm:block">
                Olá, {user.firstName}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
};