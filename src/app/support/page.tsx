'use client';

import { useState } from 'react';
import { HeadphonesIcon, Mail, MessageSquare, Send } from 'lucide-react';
import { MovingBackground } from '@/components/common/MovingBackground';
import { Button } from '@/components/common/Button';

export default function SupportPage() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 4000);
  };

  return (
    <>
      <MovingBackground />
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 py-16 px-4 relative z-10">
        
        <div className="text-center space-y-4 mb-12">
          <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto border border-indigo-500/20 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
            <HeadphonesIcon className="h-8 w-8 text-indigo-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">Central de Suporte</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Precisa de ajuda com o seu ingresso? Estamos aqui para resolver.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Coluna 1: Perguntas Frequentes */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <MessageSquare className="h-6 w-6 text-indigo-400" /> Perguntas Frequentes
            </h2>
            
            <div className="space-y-4">
              <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800">
                <h3 className="text-lg font-bold text-slate-100 mb-2">Como visualizo meu ingresso?</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Após o pagamento aprovado, acesse a aba "Minha Conta" no canto superior direito. Seu ingresso estará disponível com o QR Code para acesso ao evento.</p>
              </div>
              
              <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800">
                <h3 className="text-lg font-bold text-slate-100 mb-2">Posso transferir meu ingresso?</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Não. Por questões de segurança antifraude e controle cambista, todos os ingressos emitidos pela FastTix são estritamente nominais e intransferíveis.</p>
              </div>

              <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800">
                <h3 className="text-lg font-bold text-slate-100 mb-2">Quais as formas de pagamento?</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Aceitamos PIX (aprovação instantânea) e Cartões de Crédito (Visa, Mastercard, Elo) com parcelamento disponível de acordo com a tabela Price.</p>
              </div>
            </div>
          </div>

          {/* Coluna 2: Formulário de Contato */}
          <div>
            <div className="bg-slate-900/60 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-slate-800 h-full">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
                <Mail className="h-6 w-6 text-indigo-400" /> Envie uma mensagem
              </h2>

              {isSent ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12 animate-in zoom-in">
                  <div className="h-16 w-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400">
                    <Send className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Mensagem Enviada!</h3>
                  <p className="text-slate-400">Nossa equipe responderá no seu e-mail em até 24 horas úteis.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Nome ou CPF</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500/50 outline-none p-3.5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">E-mail para resposta</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500/50 outline-none p-3.5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Como podemos ajudar?</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500/50 outline-none p-3.5 resize-none"
                    ></textarea>
                  </div>
                  <div className="pt-2">
                    <Button type="submit" className="w-full py-3.5 flex items-center justify-center gap-2" variant="primary">
                      <Send className="h-4 w-4" /> Enviar Solicitação
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}