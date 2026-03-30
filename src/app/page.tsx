import Link from 'next/link';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

// Mock de eventos em destaque para a página inicial
const MOCK_EVENTS = [
  {
    id: 'evt-123',
    title: 'Festival de Música Tech 2026',
    date: '15 de Novembro de 2026 • 18:00',
    location: 'Arena São Paulo, SP',
    imageUrl: 'https://images.unsplash.com/photo-1540039155732-6761b54cb118?auto=format&fit=crop&q=80&w=800',
    category: 'Festival'
  },
  {
    id: 'evt-456',
    title: 'Conferência de Desenvolvedores',
    date: '20 de Dezembro de 2026 • 09:00',
    location: 'Expo Center Norte, SP',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
    category: 'Tecnologia'
  }
];

export default function HomePage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {/* Hero Section (Banner Principal) */}
      <section className="text-center py-16 px-4 sm:px-6 lg:px-8 bg-blue-600 rounded-3xl shadow-lg text-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          Os melhores eventos estão aqui.
        </h1>
        <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
          Garanta seu ingresso com segurança, rapidez e sem filas intermináveis graças ao nosso sistema de alta performance.
        </p>
      </section>

      {/* Lista de Eventos */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Eventos em Destaque</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_EVENTS.map((event) => (
            <Link href={`/events/${event.id}`} key={event.id} className="group cursor-pointer">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
                {/* Imagem do Evento */}
                <div
                  className="h-48 w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${event.imageUrl})` }}
                />
                
                {/* Detalhes do Evento */}
                <div className="p-6 flex flex-col flex-1 bg-white relative z-10">
                  <div className="text-xs font-bold tracking-wide text-blue-600 uppercase mb-2">
                    {event.category}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-6 text-gray-600 text-sm flex-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 shrink-0" />
                      <span className="truncate">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>

                  {/* Botão de Ação */}
                  <div className="w-full py-2.5 px-4 bg-gray-50 text-gray-900 font-semibold rounded-lg flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition-colors border border-gray-200 group-hover:border-blue-600">
                    Ver Ingressos
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}