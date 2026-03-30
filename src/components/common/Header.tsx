'use client';

import Link from 'next/link';
import { Ticket, ShoppingCart } from 'lucide-react';
import { useTicketStore } from '@/store/useTicketStore';
import { useCartLock } from '@/hooks/useCartLock';

export const Header = () => {
  const cart = useTicketStore((state) => state.cart);
  const { formattedTime, hasItems } = useCartLock();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo / Título */}
        <Link href="/" className="flex items-center gap-2">
          <Ticket className="h-7 w-7 text-blue-600" />
          <span className="text-2xl font-bold text-gray-900">
            Fast<span className="text-blue-600">Tix</span>
          </span>
        </Link>

        {/* Status do Carrinho / Checkout */}
        <div className="flex items-center gap-4">
          {hasItems && (
            <div className="text-sm text-right hidden sm:block">
              <div className="text-gray-500">Sua reserva expira em:</div>
              <div className="font-mono font-semibold text-amber-600 text-base">
                {formattedTime}
              </div>
            </div>
          )}
          
          <Link href="/checkout" className="relative group p-2 rounded-full hover:bg-gray-100 transition-colors">
            <ShoppingCart className="h-6 w-6 text-gray-700 group-hover:text-blue-600" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
};