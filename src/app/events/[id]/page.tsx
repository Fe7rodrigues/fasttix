'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Calendar, MapPin, ArrowLeft, Ticket, Info, Plus, Minus, ShoppingCart, Users, Clock, Loader2, ShieldAlert } from 'lucide-react';
import { useTicketStore } from '@/store/useTicketStore';
import { Button } from '@/components/common/Button';
import { formatCurrency } from '@/utils/formatCurrency';
import { MovingBackground } from '@/components/common/MovingBackground';

const EVENTS_DB: Record<string, any> = {
  'evt-201': {
    id: 'evt-201', title: 'Rock Legends: World Tour 2026', date: '12 de Jul 2026 • 20:00', location: 'Neo Química Arena, SP', imageUrl: 'https://image.pollinations.ai/prompt/rock%20concert%20stadium%20crowd?width=1920&height=1080&nologo=true', description: 'O maior show de rock do século. As lendas vivas se reúnem para uma turnê de despedida que vai tremer as estruturas da Neo Química Arena.', category: 'Show Internacional', isHighDemand: true,
  },
  'evt-202': {
    id: 'evt-202', title: 'Festival de Inverno & Jazz Sinfônico', date: '25 de Jul 2026 • 18:00', location: 'Campos do Jordão, SP', imageUrl: 'https://image.pollinations.ai/prompt/jazz%20symphony%20orchestra%20festival?width=1920&height=1080&nologo=true', description: 'Uma noite inesquecível nas montanhas com os maiores nomes do Jazz acompanhados por uma orquestra sinfônica completa.', category: 'Festival', isHighDemand: false,
  },
  'evt-203': {
    id: 'evt-203', title: 'LÚVI Fashion Trends: Verão 2027', date: '10 de Ago 2026 • 19:00', location: 'São Paulo Expo, SP', imageUrl: 'https://image.pollinations.ai/prompt/fashion%20show%20runway%20models%20lights?width=1920&height=1080&nologo=true', description: 'O evento mais aguardado do mundo da moda. Desfiles exclusivos, tendências de mercado e presença de designers renomados na passarela.', category: 'Moda & Design', isHighDemand: true,
  },
  'evt-101': {
    id: 'evt-101', title: 'Cyberpunk Synthwave Festival', date: '15 de Nov 2026 • 22:00', location: 'Neon Arena, SP', imageUrl: 'https://image.pollinations.ai/prompt/cyberpunk%20electronic%20music%20festival%20neon?width=1920&height=1080&nologo=true', description: 'Prepare-se para uma imersão total no futuro. O maior festival de música eletrônica e synthwave da América Latina.', category: 'Música Eletrônica', isHighDemand: true,
  },
  'evt-105': {
    id: 'evt-105', title: 'AC/DC Experience: High Voltage', date: '22 de Nov 2026 • 21:00', location: 'Galpão do Rock, SP', imageUrl: 'https://image.pollinations.ai/prompt/heavy%20metal%20rock%20band%20live%20stage?width=1920&height=1080&nologo=true', description: 'O tributo definitivo. Sinta a energia de estar em um verdadeiro show do AC/DC com a melhor banda cover da América do Sul.', category: 'Rock', isHighDemand: false,
  },
  'evt-106': {
    id: 'evt-106', title: 'Exposição: Luz e Sombra em Paraty', date: '05 de Dez 2026 • 10:00', location: 'Centro Histórico, RJ', imageUrl: 'https://image.pollinations.ai/prompt/minimalist%20art%20exhibition%20gallery%20shadows?width=1920&height=1080&nologo=true', description: 'Uma galeria fotográfica imersiva explorando os contrastes das cidades históricas do Brasil.', category: 'Arte & Cultura', isHighDemand: false,
  },
  'evt-103': {
    id: 'evt-103', title: 'E-Sports: World Grand Finals', date: '10 de Jan 2027 • 14:00', location: 'Arena Ibirapuera, SP', imageUrl: 'https://image.pollinations.ai/prompt/esports%20gaming%20tournament%20arena%20neon?width=1920&height=1080&nologo=true', description: 'As maiores equipes do mundo colidem no palco principal da Arena Ibirapuera. Acompanhe a grande final mundial de E-Sports ao vivo.', category: 'Gaming', isHighDemand: true,
  },
  'evt-301': {
    id: 'evt-301', title: 'Stand-up: Noite de Gala com Estrelas', date: '15 de Jan 2027 • 21:30', location: 'Teatro Municipal, SP', imageUrl: 'https://image.pollinations.ai/prompt/standup%20comedy%20microphone%20spotlight%20stage?width=1920&height=1080&nologo=true', description: 'Os maiores nomes da comédia nacional reunidos em uma noite única e exclusiva. Prepare-se para rir até chorar.', category: 'Comédia', isHighDemand: false,
  },
  'evt-302': {
    id: 'evt-302', title: 'O Fantasma da Ópera: Premiere Brasileira', date: '01 de Fev 2027 • 20:00', location: 'Teatro Renault, SP', imageUrl: 'https://image.pollinations.ai/prompt/classic%20theater%20stage%20red%20curtain%20opera?width=1920&height=1080&nologo=true', description: 'O espetáculo mais aclamado da Broadway retorna ao Brasil para uma temporada curta com cenários de tirar o fôlego.', category: 'Teatro', isHighDemand: true,
  }
};

const BATCHES_MOCK = [
  { id: 'lote-1', name: 'Entrada Inteira - 1º Lote', price: 150.00, availableQuantity: 5 },
  { id: 'lote-2', name: 'Área VIP Premium', price: 350.00, availableQuantity: 12 },
  { id: 'lote-3', name: 'Backstage Experience', price: 800.00, availableQuantity: 2 },
];

export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { addToCart } = useTicketStore();
  
  const activeEvent = EVENTS_DB[resolvedParams.id];

  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const [inQueue, setInQueue] = useState(activeEvent?.isHighDemand || false);
  const [initialPosition] = useState(Math.floor(Math.random() * 50) + 80);
  const [queuePosition, setQueuePosition] = useState(initialPosition);

  useEffect(() => {
    if (!inQueue) return;
    const interval = setInterval(() => {
      setQueuePosition((prev) => {
        const drop = Math.floor(Math.random() * 12) + 5; 
        const nextPosition = prev - drop;
        if (nextPosition <= 0) {
          clearInterval(interval);
          setTimeout(() => setInQueue(false), 500);
          return 0;
        }
        return nextPosition;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [inQueue]);

  if (!activeEvent) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 w-full">
        <h1 className="text-3xl font-bold text-white mb-4">Evento não encontrado</h1>
        <p className="text-slate-400 mb-8 text-sm">O evento que você está procurando não existe ou já foi encerrado.</p>
        <Link href="/">
          <Button variant="primary">Voltar para a Home</Button>
        </Link>
      </div>
    );
  }

  const handleQuantityChange = (batchId: string, delta: number, max: number) => {
    setQuantities(prev => {
      const current = prev[batchId] || 0;
      const next = current + delta;
      if (next < 0 || next > max) return prev;
      return { ...prev, [batchId]: next };
    });
  };

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    await new Promise(resolve => setTimeout(resolve, 600));

    Object.entries(quantities).forEach(([batchId, quantity]) => {
      if (quantity > 0) {
        const batch = BATCHES_MOCK.find(b => b.id === batchId);
        if (batch) {
          addToCart({
            batchId: batch.id,
            eventId: activeEvent.id,
            name: `${activeEvent.title} - ${batch.name}`,
            price: batch.price,
            quantity: quantity,
          });
        }
      }
    });
    router.push('/checkout');
  };

  const totalItems = Object.values(quantities).reduce((acc, curr) => acc + curr, 0);
  const totalPrice = Object.entries(quantities).reduce((acc, [batchId, qty]) => {
    const batch = BATCHES_MOCK.find(b => b.id === batchId);
    return acc + (batch ? batch.price * qty : 0);
  }, 0);

  const progressPercentage = Math.min(100, Math.max(0, 100 - (queuePosition / initialPosition) * 100));
  const estimatedMinutes = Math.max(1, Math.ceil(queuePosition / 30));

  if (inQueue) {
    return (
      <>
        <MovingBackground />
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 relative z-10 animate-in fade-in duration-1000 w-full">
          <div className="w-full max-w-lg bg-slate-900/80 backdrop-blur-xl p-6 sm:p-10 rounded-[1.5rem] shadow-2xl border border-slate-700/50 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-950 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-800 shadow-[0_0_30px_rgba(59,130,246,0.15)] relative">
              <Loader2 className="h-8 w-8 sm:h-10 sm:w-10 text-blue-500 animate-spin" />
              <Users className="h-4 w-4 text-blue-300 absolute" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mb-2 tracking-tight">Você está na fila virtual</h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mb-6">
              Devido à alta demanda para <span className="text-slate-200 font-bold">{activeEvent.title}</span>, estamos controlando o acesso.
            </p>
            <div className="bg-slate-950/50 rounded-xl p-4 sm:p-5 border border-slate-800 mb-6 space-y-4">
              <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-300">
                <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-blue-400" /> Pessoas na frente</span>
                <span className="text-xl sm:text-2xl text-white">{queuePosition}</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden relative">
                <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-1000 ease-out relative" style={{ width: `${progressPercentage}%` }}></div>
              </div>
              <div className="flex justify-between items-center text-[10px] sm:text-xs font-medium text-slate-400">
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-amber-400" /> Tempo estimado</span>
                <span>~ {estimatedMinutes} min</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3 sm:p-4 bg-red-900/10 border border-red-500/20 rounded-lg text-left">
              <ShieldAlert className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <p className="text-[10px] sm:text-xs text-red-300/80 font-medium leading-relaxed">
                <strong className="text-red-400 block mb-0.5">Não atualize a página.</strong>
                Se você sair ou atualizar, perderá seu lugar na fila.
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MovingBackground />
      <div className="w-full max-w-5xl mx-auto space-y-6 sm:space-y-8 animate-in slide-in-from-bottom-8 duration-700 py-6 sm:py-8 px-4 relative z-10 mb-16 overflow-x-hidden">
        
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-full transition-all border border-transparent hover:border-slate-700 backdrop-blur-sm w-fit"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-xs sm:text-sm font-semibold">Voltar</span>
        </Link>

        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-2xl">
          <div className="relative h-48 sm:h-72 lg:h-96 w-full bg-slate-950">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${activeEvent.imageUrl})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 sm:via-slate-900/40 to-transparent" />
            
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-blue-600/90 backdrop-blur-md text-white text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-blue-400/30 shadow-lg">
              {activeEvent.category}
            </div>
          </div>

          <div className="p-5 sm:p-8 lg:p-12 -mt-8 sm:-mt-16 lg:-mt-20 relative z-10">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 sm:mb-6 drop-shadow-lg text-balance">
              {activeEvent.title}
            </h1>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-6 mb-6 text-slate-300 font-medium w-full">
              <div className="flex items-center gap-2.5 bg-slate-950/70 sm:bg-slate-950/50 px-4 py-3 rounded-xl border border-slate-800/80 backdrop-blur-sm text-xs sm:text-sm w-full sm:w-auto">
                <Calendar className="h-4 w-4 text-blue-400 shrink-0" />
                <span className="truncate">{activeEvent.date}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-950/70 sm:bg-slate-950/50 px-4 py-3 rounded-xl border border-slate-800/80 backdrop-blur-sm text-xs sm:text-sm w-full sm:w-auto">
                <MapPin className="h-4 w-4 text-indigo-400 shrink-0" />
                <span className="truncate">{activeEvent.location}</span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs sm:text-base lg:text-lg">
              {activeEvent.description}
            </p>
          </div>
        </div>

        <div className="pt-4 sm:pt-6">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="p-2 sm:p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
              <Ticket className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
              Ingressos Disponíveis
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* LISTA DE LOTES */}
            <div className="lg:col-span-2 space-y-4">
              {BATCHES_MOCK.map((batch) => {
                const qty = quantities[batch.id] || 0;
                const isSoldOut = batch.availableQuantity === 0;

                return (
                  <div 
                    key={batch.id} 
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-5 sm:p-6 rounded-2xl border transition-all duration-300 w-full ${
                      isSoldOut 
                        ? 'bg-slate-900/30 border-slate-800/50 opacity-60 grayscale' 
                        : 'bg-slate-900/80 border-slate-700 hover:border-blue-500/50 backdrop-blur-sm'
                    }`}
                  >
                    <div className="mb-5 sm:mb-0 space-y-1">
                      <h3 className="text-base sm:text-lg font-bold text-slate-100">{batch.name}</h3>
                      <p className="text-xl sm:text-2xl font-black text-white">{formatCurrency(batch.price)}</p>
                      <p className="text-[10px] sm:text-xs text-slate-500 font-medium">
                        Taxas inclusas • {isSoldOut ? 'Esgotado' : `${batch.availableQuantity} disponíveis`}
                      </p>
                    </div>

                    {/* Controles de Quantidade adaptados para polegar no mobile */}
                    <div className="flex items-center justify-between sm:justify-center gap-4 bg-slate-950 p-2 sm:p-2 rounded-xl border border-slate-800 w-full sm:w-auto">
                      <button 
                        onClick={() => handleQuantityChange(batch.id, -1, batch.availableQuantity)}
                        disabled={qty === 0 || isSoldOut}
                        className="p-3 sm:p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50 transition-colors w-12 sm:w-auto flex justify-center"
                      >
                        <Minus className="h-5 w-5 sm:h-4 sm:w-4" />
                      </button>
                      <span className="w-8 text-center font-bold text-white text-lg font-mono">
                        {qty}
                      </span>
                      <button 
                        onClick={() => handleQuantityChange(batch.id, 1, batch.availableQuantity)}
                        disabled={qty >= batch.availableQuantity || isSoldOut}
                        className="p-3 sm:p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 transition-colors w-12 sm:w-auto flex justify-center"
                      >
                        <Plus className="h-5 w-5 sm:h-4 sm:w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SIDEBAR DE RESUMO */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900/60 backdrop-blur-sm p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800 lg:sticky lg:top-24 w-full">
                <h3 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6 border-b border-slate-800 pb-3 sm:pb-4">Resumo da Seleção</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-xs sm:text-sm text-slate-400">
                    <span>Ingressos:</span>
                    <span className="font-bold text-white">{totalItems}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 sm:pt-4 border-t border-slate-800">
                    <span className="text-sm sm:text-base text-slate-300 font-medium">Total:</span>
                    <span className="text-2xl sm:text-3xl font-black text-blue-400">{formatCurrency(totalPrice)}</span>
                  </div>
                </div>

                <div className="p-3 bg-blue-900/10 border border-blue-500/20 rounded-xl mb-5 flex items-start gap-2.5">
                  <Info className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-[10px] sm:text-xs text-blue-300/80 leading-relaxed">
                    Você terá 10 min para pagar após adicionar ao carrinho.
                  </p>
                </div>

                <Button 
                  variant="primary" 
                  className="w-full py-4 text-sm sm:text-base flex items-center justify-center gap-2"
                  disabled={totalItems === 0 || isAddingToCart}
                  onClick={handleAddToCart}
                  isLoading={isAddingToCart}
                >
                  <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
                  {isAddingToCart ? 'Processando...' : 'Adicionar ao Carrinho'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}