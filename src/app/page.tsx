'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, MapPin, ArrowRight, Zap, Flame, Trophy, Music, Star, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { MovingBackground } from '@/components/common/MovingBackground';

const FEATURED_EVENTS = [
  {
    id: 'evt-201',
    title: 'Rock Legends Experience',
    date: '12 de Jul 2026 • 20:00',
    location: 'Neo Química Arena, SP',
    imageUrl: 'https://images.unsplash.com/photo-1540039155732-6761b54cb118?auto=format&fit=crop&q=80&w=1200',
    category: 'Show Internacional',
    icon: <Flame className="h-4 w-4" />,
    rating: 5.0
  },
  {
    id: 'evt-202',
    title: 'Festival de Inverno & Jazz',
    date: '25 de Jul 2026 • 18:00',
    location: 'Campos do Jordão, SP',
    imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=1200',
    category: 'Festival',
    icon: <Music className="h-4 w-4" />,
    rating: 4.9
  },
  {
    id: 'evt-203',
    title: 'LÚVI Fashion Trends 2026',
    date: '10 de Ago 2026 • 19:00',
    location: 'São Paulo Expo, SP',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200',
    category: 'Moda & Design',
    icon: <Star className="h-4 w-4" />,
    rating: 4.8
  }
];

const ALL_EVENTS = [
  {
    id: 'evt-101',
    title: 'Cyberpunk Synthwave Festival',
    date: '15 de Nov 2026 • 22:00',
    location: 'Neon Arena, SP',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800',
    category: 'Música Eletrônica',
    icon: <Music className="h-4 w-4" />,
    rating: 4.9
  },
  {
    id: 'evt-105',
    title: 'AC/DC Cover: High Voltage Tour',
    date: '22 de Nov 2026 • 21:00',
    location: 'Galpão do Rock, SP',
    imageUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&q=80&w=800',
    category: 'Rock',
    icon: <Flame className="h-4 w-4" />,
    rating: 4.7
  },
  {
    id: 'evt-106',
    title: 'Exposição Fotográfica: Luz e Sombra',
    date: '05 de Dez 2026 • 10:00',
    location: 'Centro Histórico, Paraty - RJ',
    imageUrl: 'https://images.unsplash.com/photo-1516224498413-5619b88ce833?auto=format&fit=crop&q=80&w=800',
    category: 'Arte & Cultura',
    icon: <Camera className="h-4 w-4" />,
    rating: 4.8
  },
  {
    id: 'evt-103',
    title: 'Mundial de E-Sports: Grand Finals',
    date: '10 de Jan 2027 • 14:00',
    location: 'Arena Ibirapuera, SP',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    category: 'E-Sports',
    icon: <Trophy className="h-4 w-4" />,
    rating: 5.0
  }
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Funções de navegação matemática
  const nextSlide = () => {
    setActiveSlide((prev) => (prev === FEATURED_EVENTS.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? FEATURED_EVENTS.length - 1 : prev - 1));
  };

  // Auto-Play: Roda o carrossel a cada 5 segundos
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer); // Limpa o timer para evitar vazamento de memória
  }, []);

  return (
    <>
      <MovingBackground />
      <div className="space-y-24 pb-20 animate-in fade-in duration-1000 relative z-10">
        
        {/* Hero Section */}
        <section className="relative pt-16 pb-8">
          <div className="absolute top-1/2 left-1/2 w-[800px] h-[300px] bg-blue-600/10 rounded-full blur-[130px] -z-10 -translate-x-1/2 -translate-y-1/2 mix-blend-screen" />
          
          <div className="text-center max-w-4xl mx-auto space-y-10 px-4">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-slate-900/80 border border-slate-800 text-blue-300 text-sm font-semibold shadow-2xl backdrop-blur-sm animate-pulse">
              <Zap className="h-4 w-4 text-blue-400" /> Infraestrutura Serverless de Alta Performance
            </div>
            
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white">
              Sua <br className="hidden sm:block" />
              <span className="relative inline-block">
                <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 blur-2xl opacity-70">Experiência</span>
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.5)]">Experiência</span>
              </span>
              <br />Inquebrável.
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-sm">
              Ingressos para os maiores eventos com segurança total e fila virtual garantida, sem erros e sem espera desnecessária.
            </p>
          </div>
        </section>

        {/* Seção 1: Carrossel Controlado por Estado */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-amber-500 animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.7)]" />
              Experiências Premium
            </h2>
            <div className="flex gap-3">
              <button onClick={prevSlide} className="p-3 rounded-full bg-slate-900/80 border border-slate-700 text-white hover:bg-slate-800 transition-colors backdrop-blur-sm shadow-lg group focus:outline-none">
                <ChevronLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button onClick={nextSlide} className="p-3 rounded-full bg-slate-900/80 border border-slate-700 text-white hover:bg-slate-800 transition-colors backdrop-blur-sm shadow-lg group focus:outline-none">
                <ChevronRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Wrapper do Slider */}
          <div className="relative rounded-[2rem] overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
            {/* Faixa flexível que se move com translateX */}
            <div 
              className="flex transition-transform duration-700 ease-in-out h-full"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {FEATURED_EVENTS.map((event) => (
                <div key={event.id} className="min-w-full w-full flex-shrink-0">
                  <FeaturedCard event={event} />
                </div>
              ))}
            </div>

            {/* Indicadores (Bolinhas na base da imagem) */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
              {FEATURED_EVENTS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeSlide === index ? 'bg-amber-400 w-8 shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Ir para o slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Seção 2: Grid de Todos os Eventos */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10 border-b border-slate-800/60 pb-5">
            <div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.7)]" />
                Próximos Eventos
              </h2>
              <p className="text-slate-400 mt-2 text-lg font-medium">Explore as categorias e garanta seu lugar.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ALL_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

// COMPONENTE: Card Grande para o Carrossel
const FeaturedCard = ({ event }: { event: any }) => {
  return (
    <Link href={`/events/${event.id}`} className="group outline-none block h-[400px] sm:h-[500px] relative">
      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
           style={{ backgroundImage: `url(${event.imageUrl})` }} />
      
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

      <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end z-20">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-amber-500/20 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 uppercase tracking-widest">
            <Star className="h-4 w-4 fill-amber-300" />
            Destaque
          </div>
          <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700 text-slate-200 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">
            {event.category}
          </div>
        </div>
        
        <h3 className="text-4xl sm:text-5xl font-black text-white mb-6 drop-shadow-lg tracking-tight">
          {event.title}
        </h3>

        <div className="flex flex-wrap items-center gap-6 text-slate-300 font-medium mb-4">
          <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-xl backdrop-blur-sm border border-slate-700/50">
            <Calendar className="h-5 w-5 text-amber-400" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-xl backdrop-blur-sm border border-slate-700/50">
            <MapPin className="h-5 w-5 text-amber-400" />
            <span>{event.location}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

// COMPONENTE: Card Padrão para o Grid
const EventCard = ({ event }: { event: any }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    const { clientX, clientY } = e;
    const { left, top } = cardRef.current.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <Link 
      href={`/events/${event.id}`} 
      className="group outline-none rounded-3xl block h-full"
      onMouseMove={handleMouseMove}
    >
      <div 
        ref={cardRef}
        className="relative bg-slate-900/80 rounded-3xl overflow-hidden border border-slate-800 transition-all duration-500 group-hover:border-blue-500/50 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] h-full flex flex-col backdrop-blur-md"
      >
        <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(400px_circle_at_var(--mouse-x)_var(--mouse-y),_rgba(59,130,246,0.06),_transparent_80%)]" />

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-0 flex-1">
          <div className="relative h-64 sm:h-auto sm:col-span-5 overflow-hidden">
            <div className="absolute inset-0 bg-slate-950/20 z-10 group-hover:bg-transparent transition-colors duration-300" />
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${event.imageUrl})` }}
            />
          </div>
          
          <div className="p-8 sm:col-span-7 flex flex-col relative z-20">
            <div className="flex justify-between items-center mb-5">
              <div className="bg-slate-950/80 backdrop-blur-sm border border-slate-700/50 text-slate-200 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 uppercase tracking-wider shadow-lg">
                {event.icon}
                {event.category}
              </div>
              <div className="flex items-center gap-1 text-amber-400 font-bold text-sm bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                {event.rating.toFixed(1)}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-slate-50 mb-6 group-hover:text-blue-400 transition-colors tracking-tight line-clamp-2 leading-tight">
              {event.title}
            </h3>

            <div className="space-y-3.5 mb-10 text-slate-400 text-base flex-1 font-medium">
              <div className="flex items-center gap-3.5 bg-slate-800/40 p-3 rounded-lg border border-slate-700/60">
                <div className="p-2 rounded-lg bg-slate-800/80 text-blue-400 shadow-inner">
                  <Calendar className="h-5 w-5" />
                </div>
                <span className="truncate">{event.date}</span>
              </div>
              <div className="flex items-center gap-3.5 bg-slate-800/40 p-3 rounded-lg border border-slate-700/60">
                <div className="p-2 rounded-lg bg-slate-800/80 text-indigo-400 shadow-inner">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="truncate">{event.location}</span>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700/50 to-transparent mb-6" />

            <div className="w-full py-3.5 px-6 bg-slate-800/50 text-slate-200 font-semibold rounded-xl flex items-center justify-between group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 border border-slate-700 group-hover:border-blue-500/50 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              <span>Garantir Ingressos</span>
              <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};