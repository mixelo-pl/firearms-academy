import Navbar from './components/Navbar';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-black">
      

      {/* ================= HERO SECTION (Split Layout) ================= */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden border-b border-white/5">
        
        {/* TŁO */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center opacity-40"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEWA KOLUMNA - Tekst */}
          <div className="space-y-8">
            <div className="inline-block px-3 py-1 border border-yellow-500/30 bg-yellow-500/10 text-yellow-500 text-xs font-bold tracking-widest uppercase mb-2 rounded-sm">
              Firearms Skills Academy
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-tight tracking-tight">
              Szukasz nowej <span className="text-red-600">Pasji?</span> <br/>
              Formy aktywnej <span className="text-yellow-500">Integracji?</span>
            </h1>
            
            <div className="border-l-4 border-red-600 pl-6">
              <p className="text-lg md:text-xl text-gray-300 font-medium max-w-lg">
                Chcesz fajnie spędzić czas? Chętnie Ci w tym pomożemy.
                Profesjonalne szkolenia, bezpieczeństwo i adrenalina.
              </p>
            </div>

            {/* Przyciski */}
            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <Link 
                href="/szkolenia" 
                className="group relative bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-bold uppercase tracking-wider transition-all skew-x-[-10deg] text-center w-fit hover:shadow-[0_0_20px_rgba(220,38,38,0.6)]"
              >
                <span className="block skew-x-[10deg]">Sprawdź Ofertę</span>
              </Link>
              
              <Link 
                href="/kontakt" 
                className="group relative border border-white/20 hover:border-yellow-500 text-white hover:text-yellow-500 px-8 py-4 font-bold uppercase tracking-wider transition-all skew-x-[-10deg] text-center w-fit backdrop-blur-sm"
              >
                <span className="block skew-x-[10deg]">Kontakt</span>
              </Link>
            </div>
          </div>

          {/* PRAWA KOLUMNA - POPRAWIONA KARTA (Klikalna i wypełniona) */}
          <div className="hidden lg:flex justify-end relative h-full items-center">
            
            <Link href="/kontakt" className="block w-full max-w-sm">
              <div className="relative w-full aspect-[4/5] bg-neutral-900/90 backdrop-blur border border-white/10 p-8 flex flex-col justify-between skew-x-[-5deg] shadow-2xl hover:shadow-red-900/30 transition-all duration-500 group cursor-pointer hover:-translate-y-2 overflow-hidden">
                
                {/* Tło dekoracyjne (Wypełnia pustkę) */}
                {/* Wielki, wyblakły numer lub ikona w tle */}
                <div className="absolute -right-4 top-20 text-[10rem] font-black text-white/5 leading-none select-none group-hover:text-red-600/10 transition-colors duration-500">
                  01
                </div>
                {/* Celownik na środku */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 group-hover:text-yellow-500/10 transition-colors duration-500 transform group-hover:scale-110">
                   <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
                </div>

                {/* Narożniki */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-red-600 z-10 transition-all group-hover:w-12 group-hover:h-12"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-yellow-500 z-10 transition-all group-hover:w-12 group-hover:h-12"></div>
                
                {/* Górna część */}
                <div className="skew-x-[5deg] relative z-10">
                   <span className="inline-block px-2 py-1 bg-red-600 text-white text-xs font-bold uppercase mb-4 rounded-sm">Rekrutacja</span>
                   <h3 className="text-3xl font-black text-white uppercase italic leading-none">
                     Dołącz <br/> <span className="text-red-600 group-hover:text-red-500 transition-colors">do nas</span>
                   </h3>
                </div>
                
                {/* Dolna część - Call To Action */}
                <div className="skew-x-[5deg] relative z-10 mt-auto">
                  <p className="text-sm text-gray-400 mb-6 border-l-2 border-yellow-500 pl-4 group-hover:text-gray-300 transition-colors">
                    Kliknij tutaj, aby skontaktować się z nami i umówić termin szkolenia.
                  </p>
                  
                  <div className="flex items-center gap-3 text-yellow-500 font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                    <span>Rozpocznij</span>
                    {/* Strzałka animowana */}
                    <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                  </div>
                  
                  <div className="h-1 w-full bg-gradient-to-r from-red-600 to-transparent mt-4 group-hover:from-yellow-500 transition-all duration-500"></div>
                </div>

              </div>
            </Link>

          </div>

        </div>
      </section>

      {/* ================= SKRÓTY (Pasek pod Hero) ================= */}
      <section className="border-b border-white/5 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 divide-x divide-white/10 border-x border-white/10">
            {[
              { title: "Pozwolenie", link: "/pozwolenie" },
              { title: "Strzelectwo", link: "/szkolenia" },
              { title: "Dla Dzieci", link: "/imprezy/dzieci" },
              { title: "Ratownictwo", link: "/szkolenia" },
              { title: "Survival", link: "/szkolenia" },
              { title: "Integracje", link: "/szkolenia" }
            ].map((item, index) => (
              <Link key={index} href={item.link} className="group block py-6 px-2 hover:bg-neutral-900 transition-colors text-center relative overflow-hidden">
                <span className="block text-xs text-gray-500 font-bold uppercase mb-1 group-hover:text-red-600 transition-colors">Oferta</span>
                <span className="block text-sm md:text-base font-bold text-white uppercase group-hover:tracking-wider transition-all duration-300">{item.title}</span>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= O NAS ================= */}
      <section className="py-24 px-6 bg-black relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Tekst */}
            <div>
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
                Kim <span className="text-red-600">Jesteśmy?</span>
              </h2>
              <div className="space-y-6 text-gray-400 text-lg">
                <p>
                  W <strong className="text-white">Firearms Skills Academy</strong> stawiamy na rzetelną wiedzę i praktykę. 
                  Nie kreujemy się na "byłych operatorów jednostek specjalnych". Jesteśmy pasjonatami.
                </p>
                <div className="pl-4 border-l-2 border-yellow-500">
                  <p className="text-white italic font-medium">
                    "Kadra posiada wieloletnie doświadczenie strzeleckie, ratownicze oraz survivalowe, potwierdzone certyfikatami oraz doświadczeniem zawodowym!"
                  </p>
                </div>
              </div>
            </div>

            {/* Kafelki - Surowe, techniczne */}
            <div className="grid grid-cols-2 gap-4">
               {["Precyzja", "Bezpieczeństwo", "Survival", "Ratownictwo"].map((item, i) => (
                 <div key={i} className="aspect-video bg-neutral-900 border border-white/5 flex items-center justify-center hover:border-red-600/50 transition-colors group">
                    <span className="text-sm font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">{item}</span>
                 </div>
               ))}
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-neutral-950 py-12 text-center border-t border-white/5 text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Firearms Skills Academy.</p>
      </footer>
    </main>
  );
}