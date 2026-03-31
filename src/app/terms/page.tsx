import { Scale } from 'lucide-react';
import { MovingBackground } from '@/components/common/MovingBackground';

export default function TermsPage() {
  return (
    <>
      <MovingBackground />
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 py-16 px-4 relative z-10">
        
        <div className="text-center space-y-4 mb-12">
          <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <Scale className="h-8 w-8 text-blue-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">Termos de Uso</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Regras e condições para a utilização da plataforma FastTix e compra de ingressos.
          </p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-8 sm:p-12 rounded-[2rem] shadow-2xl border border-slate-800 space-y-8 text-slate-300 leading-relaxed">
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">1. Aceitação dos Termos</h2>
            <p>Ao acessar e utilizar a plataforma FastTix, você concorda expressamente com os presentes Termos de Uso. Caso não concorde com qualquer disposição, solicitamos que interrompa a utilização dos nossos serviços imediatamente.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">2. Ingressos Nominais e Intransferíveis</h2>
            <p>Para garantir a segurança dos nossos usuários e combater o cambismo, todos os ingressos emitidos pela FastTix são estritamente nominais e atrelados ao CPF do comprador registrado no momento do checkout.</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-400">
              <li>A transferência de titularidade não é permitida sob nenhuma circunstância.</li>
              <li>É obrigatória a apresentação de documento original com foto correspondente ao ingresso na entrada do evento.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">3. Política de Cancelamento e Reembolso</h2>
            <p>Em conformidade com o Código de Defesa do Consumidor (Art. 49), o cliente tem o direito de solicitar o cancelamento da compra e o reembolso integral do valor pago em até 7 (sete) dias após a transação, desde que a solicitação ocorra com no mínimo 48 horas de antecedência ao evento.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">4. Fila Virtual e Reserva de Carrinho</h2>
            <p>Eventos de alta demanda estão sujeitos à organização por Fila Virtual. O tempo estimado é aproximado. Ao inserir um ingresso no carrinho, ele ficará reservado por exatos 10 minutos. O não pagamento dentro deste prazo resultará na liberação automática do lote de volta para o sistema.</p>
          </section>

          <div className="pt-8 border-t border-slate-800 text-sm text-slate-500">
            Última atualização: 31 de Março de 2026.
          </div>
        </div>
      </div>
    </>
  );
}