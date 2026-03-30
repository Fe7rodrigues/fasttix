'use client';

import Link from 'next/link';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { useTicketStore } from '@/store/useTicketStore';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { CartTimer } from '@/components/checkout/CartTimer';
import { Button } from '@/components/common/Button';

export default function CheckoutPage() {
  const cart = useTicketStore((state) => state.cart);
  const hasItems = cart.length > 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Cabeçalho da Página */}
      <div className="flex items-center gap-4">
        <Link 
          href="/events/evt-123" 
          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
          title="Voltar para o evento"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h1 className="text-3xl font-extrabold text-gray-900">Finalizar Compra</h1>
      </div>

      {/* Renderização Condicional baseada no estado do carrinho */}
      {!hasItems ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-200 text-center space-y-6">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="h-10 w-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Seu carrinho está vazio</h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Você ainda não selecionou nenhum ingresso ou o tempo da sua reserva expirou e os ingressos retornaram ao lote.
          </p>
          <div className="pt-4">
            <Link href="/events/evt-123">
              <Button variant="primary">Voltar para o Evento</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna Esquerda: Resumo do Pedido e (futuramente) Dados de Pagamento */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">Resumo do Pedido</h2>
              <OrderSummary />
            </div>
          </div>
          
          {/* Coluna Direita: Timer e Ação de Compra */}
          <div className="space-y-6">
            <CartTimer />
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 sticky top-24">
              <Button className="w-full py-4 text-lg" variant="primary">
                Confirmar Pagamento
              </Button>
              <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1">
                Ambiente seguro e criptografado
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}