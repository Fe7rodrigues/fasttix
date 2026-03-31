import { Shield } from 'lucide-react';
import { MovingBackground } from '@/components/common/MovingBackground';

export default function PrivacyPage() {
  return (
    <>
      <MovingBackground />
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 py-16 px-4 relative z-10">
        
        <div className="text-center space-y-4 mb-12">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
            <Shield className="h-8 w-8 text-emerald-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">Política de Privacidade</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Como protegemos seus dados pessoais e transacionais na FastTix.
          </p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-8 sm:p-12 rounded-[2rem] shadow-2xl border border-slate-800 space-y-8 text-slate-300 leading-relaxed">
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Proteção e Conformidade LGPD</h2>
            <p>A FastTix leva a privacidade e a segurança dos seus dados a sério. Esta política descreve como coletamos, usamos, armazenamos e protegemos as suas informações pessoais, em total conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Coleta de Dados</h2>
            <p>Coletamos apenas as informações estritamente necessárias para a prestação dos nossos serviços, incluindo:</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-400">
              <li>Dados de Identificação: Nome, CPF e Data de Nascimento.</li>
              <li>Dados de Contato: E-mail, Telefone e Endereço Completo.</li>
              <li>Dados Transacionais: Informações parciais de pagamento (processadas de forma criptografada por parceiros financeiros).</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Armazenamento Seguro</h2>
            <p>Suas informações são armazenadas em servidores com tecnologia de criptografia de ponta a ponta (AES-256). Não comercializamos, alugamos ou compartilhamos seus dados pessoais com terceiros para fins de marketing não autorizado.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Seus Direitos</h2>
            <p>Você tem o direito de solicitar a exclusão, portabilidade ou retificação dos seus dados a qualquer momento através do seu painel "Minha Conta" ou entrando em contato com nosso Suporte.</p>
          </section>

          <div className="pt-8 border-t border-slate-800 text-sm text-slate-500">
            Última atualização: 31 de Março de 2026.
          </div>
        </div>
      </div>
    </>
  );
}