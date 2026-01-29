import Link from "next/link";

export default function PermitPage() {
  const steps = [
    { id: "01", title: "Klub Strzelecki", content: "Zapisz się do stowarzyszenia o charakterze strzeleckim. To pierwszy wymóg formalny.", color: "yellow" },
    { id: "02", title: "Patent & Licencja", content: "Kurs przygotowawczy, egzamin teoretyczny i praktyczny (PZSS). Następnie wniosek o licencję.", color: "red" },
    { id: "03", title: "Badania & WPA", content: "Badania lekarskie i psychologiczne. Złożenie kompletu dokumentów do Wydziału Postępowań Administracyjnych.", color: "yellow" },
    { id: "04", title: "Decyzja & Zakupy", content: 'Odbiór "Promesy" na zakup broni. Pomoc w doborze pierwszego pistoletu lub karabinu.', color: "red" }
  ];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-yellow-500 selection:text-black">
      
      {/* HEADER */}
      <section className="bg-neutral-950 py-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        {/* Tło dekoracyjne */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#262626_0%,_#000000_100%)]"></div>
        
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-2">
            Pozwolenie <span className="text-yellow-500">Krok po Kroku</span>
          </h1>
          <p className="text-gray-500 uppercase tracking-widest font-bold text-sm md:text-base">Procedura uzyskania broni palnej</p>
        </div>
      </section>

      {/* KROKI */}
      <section className="max-w-5xl mx-auto py-20 px-6">
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-6 md:before:mx-auto before:-translate-x-px before:h-full before:w-0.5 before:bg-white/10">
          {steps.map((step, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              
              {/* NUMER */}
              <div className={`flex items-center justify-center w-14 h-14 bg-black border-2 ${step.color === 'red' ? 'border-red-600 text-red-600' : 'border-yellow-500 text-yellow-500'} font-black text-xl shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-[0_0_20px_rgba(0,0,0,0.8)]`}>
                {step.id}
              </div>
              
              {/* KARTA */}
              <div className="w-[calc(100%-5rem)] md:w-[calc(50%-4rem)] bg-neutral-900 p-8 border-l-4 border-white/10 hover:border-l-4 hover:bg-neutral-800 transition-all duration-300 group-hover:border-l-red-600 group-hover:-translate-y-1">
                <h3 className="font-black text-xl text-white uppercase mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* KOSZTY & CTA */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="bg-yellow-500 text-black p-10 skew-x-[-2deg] relative overflow-hidden shadow-[0_0_40px_rgba(234,179,8,0.2)]">
          <div className="absolute top-0 right-0 w-32 h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#000_10px,#000_20px)] opacity-10"></div>
          
          <div className="relative z-10 text-center skew-x-[2deg]">
            <h3 className="text-3xl font-black uppercase mb-4">Raport Kosztów</h3>
            <p className="text-lg font-bold mb-8 max-w-2xl mx-auto leading-relaxed">
              Całkowity koszt procedury (badania, egzaminy, opłaty) to około <span className="bg-black text-yellow-500 px-2 text-2xl mx-1">2400 PLN</span>. Płatne etapami.
            </p>
            
            {/* ZAKTUALIZOWANY PRZYCISK */}
            <Link 
              href="https://bron-lts.pl/kim-jestesmy/dolacz-do-nas/" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-black text-white px-10 py-4 font-black uppercase tracking-wider hover:bg-neutral-800 transition-colors border border-black hover:border-white/20"
            >
              DOŁĄCZ DO KLUBU TERAZ
            </Link>

          </div>
        </div>
      </section>
    </main>
  );
}