'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CreditCard, ShieldCheck, AlertCircle, User, Lock } from 'lucide-react';
import { useTicketStore } from '@/store/useTicketStore';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { CartTimer } from '@/components/checkout/CartTimer';
import { CouponInput } from '@/components/checkout/CouponInput';
import { Button } from '@/components/common/Button';
import { ticketService } from '@/services/ticketService';

export default function CheckoutPage() {
  const router = useRouter();
  
  // 1. Extraímos a variável "user" do estado global
  const { cart, coupon, clearCart, user } = useTicketStore();
  const hasItems = cart.length > 0;

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePaymentAdvance = async () => {
    // 2. Trava de segurança extra caso o botão seja burlado no HTML
    if (!user) {
      setError('Você precisa estar logado para processar o pagamento.');
      return;
    }

    try {
      setIsProcessing(true);
      setError(null);

      const response = await ticketService.reserveTickets(cart, coupon?.code);
      clearCart();
      router.push(`/payment/${response.reservationId}`);
      
    } catch (err: any) {
      setError(err.message || 'Falha ao processar a reserva. Tente novamente.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 py-8 px-4">
      <div className="flex items-center gap-4">
        <Link 
          href="/" 
          className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-full transition-colors"
          title="Voltar"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Finalizar Compra</h1>
      </div>

      {!hasItems ? (
        <div className="bg-slate-900/50 backdrop-blur-sm p-12 rounded-3xl shadow-2xl border border-slate-800 text-center space-y-6">
          <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700/50">
            <CreditCard className="h-10 w-10 text-slate-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-200">Seu carrinho está vazio</h2>
          <p className="text-slate-400 max-w-md mx-auto leading-relaxed">
            Você ainda não selecionou nenhum ingresso ou o tempo da sua reserva expirou.
          </p>
          <div className="pt-6">
            <Link href="/">
              <Button variant="primary">Explorar Eventos</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-800">
              <h2 className="text-xl font-bold text-slate-100 mb-6 border-b border-slate-800 pb-4">Resumo do Pedido</h2>
              <OrderSummary />
              
              <div className="mt-8 pt-6 border-t border-slate-800">
                <h3 className="text-sm font-semibold text-slate-300 mb-4">Cupom de Desconto</h3>
                <CouponInput />
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <CartTimer />
            
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-3xl shadow-2xl border border-slate-800 sticky top-24">
              
              {/* Aviso de Login Necessário (Exibido apenas se deslogado) */}
              {!user && (
                <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-3">
                  <Lock className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-amber-400">Identificação Obrigatória</p>
                    <p className="text-xs text-amber-400/80 leading-relaxed">
                      Para a emissão de ingressos nominais e por medidas antifraude, é necessário fazer login.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 rounded-lg flex items-start gap-2 text-red-400 text-sm animate-in shake">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {/* Renderização Condicional do Botão */}
              {user ? (
                <Button 
                  className="w-full py-4 text-lg" 
                  variant="primary"
                  onClick={handlePaymentAdvance}
                  isLoading={isProcessing}
                >
                  {isProcessing ? 'Processando...' : 'Confirmar Pagamento'}
                </Button>
              ) : (
                <Link href="/account" className="block w-full">
                  <Button 
                    className="w-full py-4 text-base bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 border border-slate-600 flex items-center justify-center gap-2" 
                    variant="primary"
                  >
                    <User className="h-5 w-5" />
                    Fazer Login para Continuar
                  </Button>
                </Link>
              )}

              <div className="flex items-center justify-center gap-2 mt-5 text-xs text-slate-500 font-medium">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Ambiente seguro e criptografado</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}