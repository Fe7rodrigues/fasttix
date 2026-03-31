import Link from 'next/link';
import { Ticket } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800/60 pt-12 pb-8 mt-auto relative z-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 border-b border-slate-800/60 pb-8">
          
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <Ticket className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              Fast<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Tix</span>
            </span>
          </Link>

          <div className="flex gap-6 text-sm font-medium text-slate-400">
            <Link href="/terms" className="hover:text-blue-400 transition-colors">Termos de Uso</Link>
            <Link href="/privacy" className="hover:text-blue-400 transition-colors">Privacidade</Link>
            <Link href="/support" className="hover:text-blue-400 transition-colors">Suporte</Link>
          </div>
        </div>

        <div className="text-center text-slate-500 text-sm font-medium flex flex-col items-center justify-center gap-1.5">
          <p>&copy; {currentYear} FastTix Premium Ticketing.</p>
          <p className="text-slate-400">
            Desenvolvido e todos os direitos reservados a{' '}
            <a 
              href="https://www.linkedin.com/in/fe7rodrigues/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 font-bold hover:text-blue-300 hover:underline transition-colors"
            >
              Fernando Rodrigues
            </a>.
          </p>
        </div>
      </div>
    </footer>
  );
};