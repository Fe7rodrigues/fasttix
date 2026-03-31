'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, MapPin, ArrowRight, Zap, Flame, Trophy, Music, Star, ChevronLeft, ChevronRight, Camera, Theater, Mic2, Timer, Lock } from 'lucide-react';
import { MovingBackground } from '@/components/common/MovingBackground';

const FEATURED_EVENTS = [
  {
    id: 'evt-201',
    title: 'Rock Legends: World Tour 2026',
    date: '12 de Jul 2026 • 20:00',
    location: 'Neo Química Arena, SP',
    imageUrl: 'https://images.pexels.com/photos/11963130/pexels-photo-11963130.png?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Show Internacional',
    icon: <Flame className="h-4 w-4" />,
    rating: 5.0
  },
  {
    id: 'evt-202',
    title: 'Festival de Inverno & Jazz Sinfônico',
    date: '25 de Jul 2026 • 18:00',
    location: 'Campos do Jordão, SP',
    imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=1200',
    category: 'Festival',
    icon: <Music className="h-4 w-4" />,
    rating: 4.9
  },
  {
    id: 'evt-203',
    title: 'LÚVI Fashion Trends: Verão 2027',
    date: '10 de Ago 2026 • 19:00',
    location: 'São Paulo Expo, SP',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200',
    category: 'Moda & Design',
    icon: <Star className="h-4 w-4" />,
    rating: 4.8
  }
];

const UPCOMING_EVENTS = [
  {
    id: 'evt-401',
    title: 'K-Pop SuperFest: Live in SP',
    date: '10 de Nov 2026 • 19:00',
    location: 'Allianz Parque, SP',
    imageUrl: 'https://images.pexels.com/photos/31142564/pexels-photo-31142564.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Festival Asiático',
    openSalesDate: '2026-04-10T12:00:00', 
  },
  {
    id: 'evt-402',
    title: 'Final - Campeonato Brasileiro 2026',
    date: '06 de Dez 2026 • 16:00',
    location: 'Estádio do Maracanã, RJ',
    imageUrl: 'https://images.pexels.com/photos/15926253/pexels-photo-15926253.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Esportes',
    openSalesDate: '2026-04-05T10:00:00', 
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
    title: 'AC/DC Experience: High Voltage',
    date: '22 de Nov 2026 • 21:00',
    location: 'Galpão do Rock, SP',
    imageUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&q=80&w=800',
    category: 'Rock',
    icon: <Flame className="h-4 w-4" />,
    rating: 4.7
  },
  {
    id: 'evt-106',
    title: 'Exposição: Luz e Sombra em Paraty',
    date: '05 de Dez 2026 • 10:00',
    location: 'Centro Histórico, RJ',
    imageUrl: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=800',
    category: 'Arte & Cultura',
    icon: <Camera className="h-4 w-4" />,
    rating: 4.8
  },
  {
    id: 'evt-103',
    title: 'E-Sports: World Grand Finals',
    date: '10 de Jan 2027 • 14:00',
    location: 'Arena Ibirapuera, SP',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    category: 'Gaming',
    icon: <Trophy className="h-4 w-4" />,
    rating: 5.0
  },
  {
    id: 'evt-301',
    title: 'Stand-up: Noite de Gala com Estrelas',
    date: '15 de Jan 2027 • 21:30',
    location: 'Teatro Municipal, SP',
    imageUrl: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&q=80&w=800',
    category: 'Comédia',
    icon: <Mic2 className="h-4 w-4" />,
    rating: 4.6
  },
  {
    id: 'evt-302',
    title: 'O Fantasma da Ópera: Premiere Brasileira',
    date: '01 de Fev 2027 • 20:00',
    location: 'Teatro Renault, SP',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800',
    category: 'Teatro',
    icon: <Theater className="h-4 w-4" />,
    rating: 4.9
  }
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => setActiveSlide((p) => (p === FEATURED_EVENTS.length - 1 ? 0 : p + 1));
  const prevSlide = () => setActiveSlide((p) => (p === 0 ? FEATURED_EVENTS.length - 1 : p - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <MovingBackground />
      <div className="space-y-16 sm:space-y-24 pb-12 sm:pb-20 animate-in fade-in duration-1000 relative z-10 w-full overflow-hidden">
        
        {/* HERO */}
        <section className="relative pt-10 sm:pt-16 pb-2 sm:pb-4 w-full">
          <div className="text-center w-full max-w-4xl mx-auto space-y-6 px-4">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-semibold shadow-2xl backdrop-blur-sm animate-pulse max-w-full">
              <Zap className="h-4 w-4 shrink-0" /> 
              <span className="truncate">Vendas em Tempo Real e Fila Virtual</span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight sm:tracking-tighter leading-tight sm:leading-[0.9] text-white">
              Momentos <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Inesquecíveis.</span>
            </h1>
          </div>
        </section>

        {/* DESTAQUES (CARROSSEL) */}
        <section className="w-full max-w-[1200px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2 italic">
              <span className="text-amber-500">#</span> Destaques
            </h2>
            {/* Controles ocultos no mobile para poupar espaço */}
            <div className="hidden sm:flex gap-2">
              <button onClick={prevSlide} className="p-3 rounded-full bg-slate-900 border border-slate-700 hover:bg-slate-800 transition-all focus:outline-none">
                <ChevronLeft className="h-6 w-6 text-white" />
              </button>
              <button onClick={nextSlide} className="p-3 rounded-full bg-slate-900 border border-slate-700 hover:bg-slate-800 transition-all focus:outline-none">
                <ChevronRight className="h-6 w-6 text-white" />
              </button>
            </div>
          </div>

          {/* Container do Carrossel adaptado */}
          <div className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden border border-slate-800 shadow-2xl aspect-[4/5] sm:aspect-video lg:aspect-[21/9] w-full">
            <div className="flex transition-transform duration-1000 ease-in-out h-full" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
              {FEATURED_EVENTS.map((event) => (
                <Link key={event.id} href={`/events/${event.id}`} className="min-w-full relative group h-full bg-slate-900 block cursor-pointer">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-105" style={{ backgroundImage: `url(${event.imageUrl})` }} />
                  {/* Gradiente mais forte no mobile para garantir leitura */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 sm:via-slate-950/40 to-transparent" />
                  
                  <div className="absolute inset-0 p-5 sm:p-16 flex flex-col justify-end">
                    <h3 className="text-3xl sm:text-6xl font-black text-white mb-4 sm:mb-6 leading-tight sm:leading-none tracking-tight drop-shadow-md text-balance">
                      {event.title}
                    </h3>
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-slate-300 font-bold uppercase tracking-widest text-[10px] sm:text-sm w-full sm:w-auto">
                        <div className="flex items-center gap-1.5 sm:gap-2 bg-blue-600 px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-white shadow-lg shrink-0">
                          <Calendar className="h-3 w-3 sm:h-4 sm:w-4" /> {event.date.split('•')[0]}
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-800/80 backdrop-blur-sm px-3 py-2 sm:px-4 sm:py-2 rounded-lg border border-slate-700 shrink-0">
                          <MapPin className="h-3 w-3 sm:h-4 sm:w-4" /> <span className="truncate max-w-[120px] sm:max-w-none">{event.location.split(',')[0]}</span>
                        </div>
                      </div>
                      
                      <div className="mt-2 sm:mt-0 sm:ml-auto w-full sm:w-auto">
                        <span className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-white text-slate-900 font-black rounded-xl sm:rounded-full hover:bg-blue-400 hover:text-white transition-colors duration-300">
                          Garantir Ingresso <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PRÓXIMOS LANÇAMENTOS */}
        <section className="w-full max-w-7xl mx-auto px-4 lg:px-8">
          <div className="mb-6 sm:mb-12 border-b border-slate-800 pb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl sm:text-3xl font-bold text-white mb-2 flex items-center gap-2">
                <Timer className="h-6 w-6 sm:h-8 sm:w-8 text-indigo-400 shrink-0" /> Próximos Lançamentos
              </h2>
              <p className="text-slate-400 text-xs sm:text-lg">As vendas abrirão em breve.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
            {UPCOMING_EVENTS.map((event) => (
              <UpcomingEventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

        {/* TODOS OS EVENTOS */}
        <section className="w-full max-w-7xl mx-auto px-4 lg:px-8">
          <div className="mb-6 sm:mb-12 border-b border-slate-800 pb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl sm:text-3xl font-bold text-white mb-2">Explore Todos os Eventos</h2>
              <p className="text-slate-400 text-xs sm:text-lg">Ingresso nominal e intransferível.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {ALL_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function UpcomingEventCard({ event }: { event: any }) {
  return (
    <div className="flex flex-col sm:flex-row bg-slate-900/50 rounded-2xl sm:rounded-3xl border border-slate-800 overflow-hidden backdrop-blur-sm w-full">
      <div className="w-full sm:w-2/5 h-40 sm:h-auto relative shrink-0">
        <div className="absolute inset-0 bg-cover bg-center grayscale opacity-60" style={{ backgroundImage: `url(${event.imageUrl})` }} />
        <div className="absolute inset-0 bg-slate-950/40 mix-blend-multiply" />
        <div className="absolute top-3 left-3 z-20 bg-slate-950/90 text-[10px] font-black px-3 py-1.5 rounded-full text-indigo-400 border border-indigo-500/20 uppercase tracking-tighter">
          {event.category}
        </div>
      </div>

      <div className="p-5 sm:p-8 flex-1 flex flex-col justify-center w-full">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg sm:text-2xl font-bold text-slate-300 leading-tight pr-2">{event.title}</h3>
          <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-slate-600 shrink-0 mt-1" />
        </div>
        
        <div className="space-y-1.5 text-slate-500 text-xs sm:text-sm font-medium mb-5">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0" /> {event.date}
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0" /> <span className="truncate">{event.location}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800/80 w-full">
          <p className="text-[10px] sm:text-xs text-indigo-400 font-bold uppercase tracking-widest mb-2.5">Abertura em</p>
          <CountdownTimer targetDate={event.openSalesDate} />
        </div>
      </div>
    </div>
  );
}

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-2 w-full max-w-[280px]">
      <TimeBox value={timeLeft.days} label="Dias" />
      <TimeBox value={timeLeft.hours} label="Horas" />
      <TimeBox value={timeLeft.minutes} label="Min" />
      <TimeBox value={timeLeft.seconds} label="Seg" />
    </div>
  );
}

function TimeBox({ value, label }: { value: number, label: string }) {
  return (
    <div className="flex flex-col items-center justify-center bg-slate-950 border border-slate-700/50 rounded-lg p-1.5 sm:p-2 w-full shadow-inner">
      <span className="text-sm sm:text-xl font-black text-white font-mono leading-none">
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-[8px] sm:text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">
        {label}
      </span>
    </div>
  );
}

function EventCard({ event }: { event: any }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mouse-x', `${e.clientX - left}px`);
    cardRef.current.style.setProperty('--mouse-y', `${e.clientY - top}px`);
  };

  return (
    <Link href={`/events/${event.id}`} onMouseMove={handleMouseMove} className="group block h-full outline-none w-full">
      <div ref={cardRef} className="relative h-full bg-slate-900/50 rounded-2xl sm:rounded-3xl border border-slate-800 overflow-hidden backdrop-blur-sm transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] flex flex-col">
        <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(350px_circle_at_var(--mouse-x)_var(--mouse-y),_rgba(59,130,246,0.08),_transparent_80%)]" />
        
        <div className="h-44 sm:h-56 overflow-hidden relative border-b border-slate-800 bg-slate-900 shrink-0">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${event.imageUrl})` }} />
          <div className="absolute top-3 left-3 z-20 bg-slate-950/90 text-[10px] font-black px-2.5 py-1 rounded-full text-blue-400 border border-blue-500/20 uppercase tracking-tighter">
            {event.category}
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between relative z-20">
          <div className="space-y-3">
            <div className="flex justify-between items-start gap-3">
              <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2 tracking-tight leading-tight">{event.title}</h3>
              <div className="flex items-center gap-1 text-amber-400 font-black text-[10px] sm:text-xs bg-amber-400/10 px-1.5 py-1 rounded-md border border-amber-500/10 shrink-0">
                <Star className="h-3 w-3 fill-amber-400" /> {event.rating}
              </div>
            </div>
            <div className="space-y-1.5 text-slate-400 text-xs font-medium">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-blue-500 shrink-0" /> <span className="truncate">{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0" /> <span className="truncate">{event.location}</span>
              </div>
            </div>
          </div>
          
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-blue-400 text-xs sm:text-sm font-bold group-hover:text-white transition-colors mt-4">
            Comprar Agora <ArrowRight className="h-4 w-4 transform group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}