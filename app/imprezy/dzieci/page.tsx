import Navbar from "../../components/Navbar";
import Link from "next/link";

const EVENTS = [
  { title: "Urodziny Survivalowe", sub: "Przetrwanie", icon: "🌲" },
  { title: "Urodziny Militarne", sub: "Musztra i Taktyka", icon: "🪖" },
  { title: "Strzelanki ASG", sub: "Adrenalina", icon: "🎯" },
  { title: "Półkolonie", sub: "Wakacje Specjalsów", icon: "⛺" }
];

export default function KidsEventsPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-green-500 selection:text-black">
      

      {/* HERO SECTION - ZMODYFIKOWANA */}
      <section className="bg-neutral-950 py-32 px-6 text-center border-b border-white/5 overflow-hidden relative">
        {/* Tło gradientowe */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_100%)]"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          {/* NOWY GŁÓWNY TYTUŁ */}
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 drop-shadow-[0_4px_0_rgba(255,0,0,0.5)] leading-none">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-yellow-500">
              Dla Młodzieży
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 font-medium max-w-2xl mx-auto">
            Odciągnij ich od komputera. Daj im prawdziwą misję, która uczy współpracy i dyscypliny.
          </p>
        </div>
      </section>

      {/* LISTA OFERT (Bez zmian) */}
      <div className="max-w-7xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {EVENTS.map((item, index) => (
          <div key={index} className="bg-neutral-900 border-2 border-dashed border-neutral-800 p-8 hover:border-red-600 hover:bg-neutral-800 transition-all group">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-2xl font-black uppercase text-white group-hover:text-yellow-500 transition-colors">{item.title}</h3>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{item.sub}</p>
              </div>
              <div className="text-4xl grayscale group-hover:grayscale-0 transition-all">{item.icon}</div>
            </div>
            
            <p className="text-gray-400 mb-8 text-sm leading-relaxed">
              Pełen profesjonalizm, bezpieczne repliki, instruktorzy z podejściem pedagogicznym.
              Nauka współpracy i dyscypliny poprzez świetną zabawę.
            </p>

            <Link href="/kontakt" className="block w-full text-center bg-white/5 py-3 font-bold uppercase hover:bg-red-600 transition-colors border border-white/5 group-hover:border-red-600/50">
              Rezerwuj Termin
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}