'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { QrCode, CheckCircle, Clock, ShieldCheck, Copy, CreditCard, Lock, ChevronDown } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { formatCurrency } from '@/utils/formatCurrency';

// Simulação do valor da reserva que viria do Back-end
const MOCK_ORDER_TOTAL = 450.00; 
const INTEREST_RATE_AM = 0.0299; // 2,99% ao mês

export default function PaymentPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  
  const [timeLeft, setTimeLeft] = useState(600);
  const [copied, setCopied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card'>('pix');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  
  // Estado para o controle de parcelas
  const [selectedInstallment, setSelectedInstallment] = useState<number>(1);

  useEffect(() => {
    if (paymentSuccess) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [paymentSuccess]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleCopyPix = () => {
    navigator.clipboard.writeText('00020126580014BR.GOV.BCB.PIX0136fasttix-payments@exemplo.com.br...');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCreditCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 2500);
  };

  // Geração da Tabela Price de Parcelamento
  const installmentsOptions = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1;
    if (n === 1) {
      return { n, installmentValue: MOCK_ORDER_TOTAL, total: MOCK_ORDER_TOTAL, hasInterest: false };
    }
    // Fórmula Price: PMT = PV * [ i * (1 + i)^n ] / [ (1 + i)^n - 1 ]
    const pmt = MOCK_ORDER_TOTAL * ((INTEREST_RATE_AM * Math.pow(1 + INTEREST_RATE_AM, n)) / (Math.pow(1 + INTEREST_RATE_AM, n) - 1));
    return { n, installmentValue: pmt, total: pmt * n, hasInterest: true };
  });

  const currentInstallment = installmentsOptions.find(opt => opt.n === selectedInstallment)!;

  if (paymentSuccess) {
    return (
      <div className="max-w-2xl mx-auto mt-16 p-12 bg-slate-900/60 backdrop-blur-sm rounded-3xl shadow-2xl border border-emerald-500/30 text-center animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
          <CheckCircle className="h-12 w-12 text-emerald-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Pagamento Aprovado!</h2>
        <p className="text-slate-400 mb-8">
          Seus ingressos foram emitidos. O número do seu pedido é <span className="text-blue-400 font-mono">#{resolvedParams.id.split('-')[0].toUpperCase()}</span>.
        </p>
        <Link href="/">
          <Button variant="primary" className="mx-auto">Acessar Meus Ingressos</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 py-8">
      
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Finalizar Pagamento</h1>
        <p className="text-slate-400">
          Pedido <span className="font-mono text-blue-400">#{resolvedParams.id.split('-')[0].toUpperCase()}</span> reservado.
        </p>
      </div>

      <div className="bg-slate-900/60 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
        
        <div className="flex border-b border-slate-800">
          <button
            onClick={() => setPaymentMethod('pix')}
            className={`flex-1 flex items-center justify-center gap-2 p-5 text-sm font-semibold transition-colors ${
              paymentMethod === 'pix' 
                ? 'bg-slate-800/80 text-blue-400 border-b-2 border-blue-500' 
                : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
            }`}
          >
            <QrCode className="h-5 w-5" />
            PIX
          </button>
          <button
            onClick={() => setPaymentMethod('credit_card')}
            className={`flex-1 flex items-center justify-center gap-2 p-5 text-sm font-semibold transition-colors ${
              paymentMethod === 'credit_card' 
                ? 'bg-slate-800/80 text-blue-400 border-b-2 border-blue-500' 
                : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
            }`}
          >
            <CreditCard className="h-5 w-5" />
            Cartão de Crédito
          </button>
        </div>

        <div className="bg-slate-800/30 px-8 py-4 border-b border-slate-800 flex justify-between items-center">
          <span className="text-sm text-slate-400 font-medium">Conclua o pagamento em até:</span>
          <div className="flex items-center gap-2 bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20">
            <Clock className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-mono font-bold text-amber-400">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        {paymentMethod === 'pix' && (
          <div className="p-8 text-center space-y-8 animate-in slide-in-from-left-4 duration-300">
            <p className="text-slate-300 leading-relaxed max-w-md mx-auto">
              Abra o aplicativo do seu banco, escolha a opção PIX Copia e Cola ou escaneie o QR Code abaixo.
            </p>
            <div className="inline-block p-4 bg-white rounded-2xl shadow-lg">
              <div className="w-48 h-48 bg-[url('https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=FastTixDemo')] bg-contain bg-no-repeat bg-center opacity-90" />
            </div>
            <div className="max-w-md mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
              </div>
              <input
                type="text"
                readOnly
                value="00020126580014BR.GOV.BCB.PIX0136fasttix-payments..."
                className="w-full bg-slate-950 border border-slate-700 text-slate-400 text-sm rounded-xl focus:ring-0 block pl-10 pr-24 p-4 font-mono truncate"
              />
              <button
                onClick={handleCopyPix}
                className="absolute right-2 top-2 bottom-2 px-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2"
              >
                {copied ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          </div>
        )}

        {paymentMethod === 'credit_card' && (
          <div className="p-8 animate-in slide-in-from-right-4 duration-300">
            <form onSubmit={handleCreditCardSubmit} className="space-y-6 max-w-md mx-auto">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">Número do Cartão</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <CreditCard className="h-5 w-5 text-slate-500" />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 block pl-10 p-3.5 placeholder-slate-600 transition-all outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">Nome Impresso no Cartão</label>
                  <input
                    type="text"
                    required
                    placeholder="FERNANDO RODRIGUES"
                    className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 block p-3.5 placeholder-slate-600 transition-all uppercase outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Vencimento</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/AA"
                      maxLength={5}
                      className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 block p-3.5 placeholder-slate-600 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">CVV</label>
                    <input
                      type="text"
                      required
                      placeholder="123"
                      maxLength={4}
                      className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 block p-3.5 placeholder-slate-600 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Seletor de Parcelamento */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">Opções de Parcelamento</label>
                  <div className="relative">
                    <select
                      value={selectedInstallment}
                      onChange={(e) => setSelectedInstallment(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 block p-3.5 appearance-none cursor-pointer outline-none"
                    >
                      {installmentsOptions.map(opt => (
                        <option key={opt.n} value={opt.n} className="bg-slate-900 text-slate-200">
                          {opt.n}x de {formatCurrency(opt.installmentValue)} {opt.hasInterest ? `(Total: ${formatCurrency(opt.total)})` : 'sem juros'}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    </div>
                  </div>
                  {currentInstallment.hasInterest && (
                    <p className="text-xs text-amber-500/80 mt-2 font-medium">
                      * Juros de {(INTEREST_RATE_AM * 100).toFixed(2).replace('.', ',')}% a.m. aplicados.
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <Button 
                  type="submit" 
                  className="w-full py-4 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 flex justify-between px-6"
                  isLoading={isProcessing}
                >
                  {!isProcessing && (
                    <>
                      <span className="flex items-center"><Lock className="h-5 w-5 mr-2" /> Pagar</span>
                      <span>{formatCurrency(currentInstallment.total)}</span>
                    </>
                  )}
                  {isProcessing && 'Processando Transação...'}
                </Button>
                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-500 font-medium">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>Transação criptografada de ponta a ponta</span>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>

      {!paymentSuccess && (
        <div className="text-center pt-4">
          <Link href="/">
            <Button variant="secondary" className="border-none bg-transparent hover:bg-slate-800/50">
              Cancelar Compra
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}