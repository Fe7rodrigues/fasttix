'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  User as UserIcon, 
  Mail, 
  CreditCard, 
  ShoppingBag, 
  LogOut, 
  ChevronRight, 
  Ticket, 
  ShieldCheck, 
  Phone, 
  MapPin,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { useTicketStore } from '@/store/useTicketStore';
import { Button } from '@/components/common/Button';
import { formatCurrency } from '@/utils/formatCurrency';

const MOCK_ORDERS = [
  {
    id: 'ord-12345',
    date: '31/03/2026',
    finalTotal: 270.00,
    items: [
      { name: 'Cyberpunk Synthwave Festival - Lote 1', quantity: 2 }
    ]
  }
];

export default function AccountPage() {
  const router = useRouter();
  const { user, login, logout } = useTicketStore();
  const [isMounted, setIsMounted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  
  const [formData, setFormData] = useState({ 
    firstName: '', 
    email: '', 
    cpf: '',
    phone: '',
    cep: '',
    address: '',
    addressNumber: '' // Estado do novo campo
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // --- FUNÇÕES DE MÁSCARA E VALIDAÇÃO ---

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const onlyLetters = e.target.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
    setFormData({ ...formData, firstName: onlyLetters });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
    value = value.replace(/(\d{5})(\d)/, '$1-$2');
    setFormData({ ...formData, phone: value });
  };

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    setFormData({ ...formData, cpf: value });
  };

  const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); 
    if (value.length > 8) value = value.slice(0, 8); 
    
    const formattedCep = value.replace(/^(\d{5})(\d)/, '$1-$2');
    setFormData(prev => ({ ...prev, cep: formattedCep }));

    if (value.length === 8) {
      setIsLoadingCep(true);
      setErrorMsg(null);
      
      try {
        const response = await fetch(`https://viacep.com.br/ws/${value}/json/`);
        const data = await response.json();

        if (data.erro) {
          setErrorMsg('CEP não encontrado. Verifique os números digitados.');
        } else {
          // Preenche Rua, Bairro e Cidade, e limpa o número para o usuário digitar
          setFormData(prev => ({ 
            ...prev, 
            address: `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`,
            addressNumber: ''
          }));
        }
      } catch (error) {
        setErrorMsg('Falha ao buscar o CEP. Digite o endereço manualmente.');
      } finally {
        setIsLoadingCep(false);
      }
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (formData.phone.length !== 15) { 
      setErrorMsg('O telefone deve conter o DDD e 9 dígitos. Ex: (15) 99999-9999');
      return;
    }

    if (formData.cpf.length !== 14) { 
      setErrorMsg('O CPF deve estar completo (11 dígitos).');
      return;
    }

    if (formData.cep.length !== 9) {
      setErrorMsg('O CEP deve conter 8 dígitos.');
      return;
    }

    if (formData.firstName.trim().length < 3) {
      setErrorMsg('Insira um nome válido.');
      return;
    }

    if (!formData.addressNumber.trim()) {
      setErrorMsg('Informe o número da residência.');
      return;
    }

    login(formData);
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (!isMounted) return null;

  // TELA DE CADASTRO
  if (!user) {
    return (
      <div className="max-w-xl mx-auto space-y-8 animate-in fade-in duration-500 py-12 px-4">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <UserIcon className="h-8 w-8 text-blue-400" />
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Acesse sua conta</h1>
          <p className="text-slate-400 text-sm">
            Complete seu cadastro para avançar para o pagamento.
          </p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-slate-800">
          
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-xl flex items-start gap-3 text-red-400 text-sm animate-in shake">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p>{errorMsg}</p>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={handleNameChange}
                  placeholder="Apenas letras"
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 block p-3.5 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">Telefone</label>
                <input
                  type="text"
                  required
                  maxLength={15}
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  placeholder="(15) 99999-9999"
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 block p-3.5 outline-none transition-all font-mono"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1.5">E-mail</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 block p-3.5 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">CPF</label>
                <input
                  type="text"
                  required
                  maxLength={14}
                  value={formData.cpf}
                  onChange={handleCpfChange}
                  placeholder="000.000.000-00"
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 block p-3.5 outline-none transition-all font-mono"
                />
              </div>
              <div className="flex items-end pb-3 text-xs text-slate-500 gap-1 italic">
                <ShieldCheck className="h-4 w-4 text-emerald-500" /> Verificação nominal.
              </div>
            </div>

            {/* SEÇÃO CEP, ENDEREÇO E NÚMERO DIVIDIDA */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-3">
                <label className="block text-sm font-medium text-slate-400 mb-1.5">CEP</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength={9}
                    value={formData.cep}
                    onChange={handleCepChange}
                    placeholder="00000-000"
                    className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 block p-3.5 outline-none transition-all font-mono"
                  />
                  {isLoadingCep && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-6">
                <label className="block text-sm font-medium text-slate-400 mb-1.5">Endereço (Rua/Bairro/UF)</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Busca automática via CEP"
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 block p-3.5 outline-none transition-all"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-sm font-medium text-slate-400 mb-1.5">Número</label>
                <input
                  type="text"
                  required
                  value={formData.addressNumber}
                  onChange={(e) => setFormData({ ...formData, addressNumber: e.target.value })}
                  placeholder="Ex: 123"
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/50 block p-3.5 outline-none transition-all"
                />
              </div>
            </div>

            <div className="pt-4">
              <Button type="submit" className="w-full py-3.5" variant="primary">
                Salvar Cadastro e Entrar
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // TELA DASHBOARD
  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500 py-12 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800/70">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Minha Conta</h1>
          <p className="text-slate-400 mt-1.5 text-lg font-medium">Dados de faturamento e acesso.</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-slate-900 border border-slate-700 hover:text-red-400 transition-all font-semibold"
        >
          <LogOut className="h-5 w-5" /> Sair
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-slate-800 space-y-8 h-fit">
          <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
            <div className="p-3.5 rounded-2xl bg-slate-800 text-blue-400">
              <UserIcon className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Perfil</h2>
          </div>
          
          <div className="space-y-4">
            <InfoItem icon={UserIcon} label="Nome" value={user.firstName} />
            <InfoItem icon={Mail} label="E-mail" value={user.email} />
            <InfoItem icon={CreditCard} label="CPF" value={user.cpf} />
            <InfoItem icon={Phone} label="Telefone" value={user.phone} />
            {/* O endereço agora exibe o endereço completo + o número cadastrado */}
            <InfoItem icon={MapPin} label={`Endereço (CEP: ${user.cep})`} value={`${user.address}, nº ${user.addressNumber}`} />
          </div>
          
          <Button className="w-full text-sm" variant="secondary">Atualizar Perfil</Button>
        </div>

        <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-slate-800 space-y-8">
          <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
            <div className="p-3.5 rounded-2xl bg-slate-900 text-blue-400">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Meus Ingressos</h2>
          </div>

          <div className="space-y-6">
            {MOCK_ORDERS.map(order => (
              <div key={order.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800/70">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Pedido #{order.id.split('-')[1]}</p>
                    <p className="text-sm text-slate-400 font-medium">Realizado em {order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-white">{formatCurrency(order.finalTotal)}</p>
                    <span className="text-xs font-bold text-emerald-400">Pagamento Aprovado</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <div className='flex items-center gap-3'>
                            <Ticket className='h-5 w-5 text-blue-400' />
                            <div>
                               <p className="text-slate-100 font-semibold">{item.name} x {item.quantity}</p>
                               <p className="text-xs text-slate-500">Titular: {user.firstName} • {user.cpf}</p>
                            </div>
                        </div>
                        <Link href={`/account/tickets/${order.id}`} className="text-slate-300 font-bold text-sm px-4 py-2 bg-slate-800 rounded-lg border border-slate-700 hover:bg-slate-700 transition-colors">
                            Visualizar
                        </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfoItemProps {
  icon: React.ElementType;
  label: string;
  value: string;
}

const InfoItem = ({ icon: Icon, label, value }: InfoItemProps) => (
  <div className="flex items-center gap-3.5 bg-slate-950 p-4 rounded-xl border border-slate-800">
    <div className="p-2.5 rounded-lg bg-slate-900 text-slate-500">
      <Icon className="h-5 w-5" />
    </div>
    <div className="flex-1 overflow-hidden">
      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{label}</p>
      <p className="text-slate-100 font-semibold truncate">{value}</p>
    </div>
  </div>
);