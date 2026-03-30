import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  isLoading?: boolean;
}

export const Button = ({
  children,
  variant = 'primary',
  isLoading = false,
  className = '',
  disabled,
  ...props
}: ButtonProps) => {
  const baseStyles = "px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98] overflow-hidden relative";
  
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]",
    secondary: "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 hover:border-slate-500 shadow-sm",
    danger: "bg-gradient-to-r from-red-900/80 to-red-800/80 text-red-100 hover:from-red-800 hover:to-red-700 border border-red-500/30 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className} group`}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Efeito de brilho interno dinâmico */}
      <div className="absolute inset-0 bg-white/20 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700 ease-in-out z-0 opacity-0 group-hover:opacity-100" />
      
      <div className="relative z-10 flex items-center gap-2">
        {isLoading && (
          <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
        )}
        {children}
      </div>
    </button>
  );
};