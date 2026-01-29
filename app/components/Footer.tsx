import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-neutral-950 border-t border-white/10 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* KOLUMNA 1: INFO */}
        <div className="space-y-4">
          <h3 className="text-white font-black text-xl uppercase tracking-tighter">
            Firearms <span className="text-red-600">Academy</span>
          </h3>
          <p className="text-sm leading-relaxed">
            Profesjonalne szkolenia strzeleckie, taktyka i survival. 
            Wiedza oparta na realnym doświadczeniu, nie teorii.
          </p>
        </div>

        {/* KOLUMNA 2: NAWIGACJA */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-4 border-l-2 border-yellow-500 pl-2">Na skróty</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/szkolenia" className="hover:text-red-600 transition-colors">Szkolenia</Link></li>
            <li><Link href="/pozwolenie" className="hover:text-red-600 transition-colors">Pozwolenie na broń</Link></li>
            <li><Link href="/imprezy/dzieci" className="hover:text-red-600 transition-colors">Dla Dzieci</Link></li>
            <li><Link href="/galeria" className="hover:text-red-600 transition-colors">Galeria</Link></li>
          </ul>
        </div>

        {/* KOLUMNA 3: KONTAKT */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2">Kontakt</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="text-red-600">EMAIL:</span> biuro@fs-academy.pl
            </li>
            <li className="flex items-center gap-2">
              <span className="text-yellow-500">TEL:</span> +48 571 390 306
            </li>
            <li className="mt-4 text-xs text-gray-500">
              
            </li>
          </ul>
        </div>

        {/* KOLUMNA 4: SOCIAL / CTA */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-4">Dołącz do nas</h4>
          <Link 
            href="/kontakt" 
            className="inline-block bg-white/5 border border-white/10 hover:border-red-600 text-white px-6 py-3 font-bold uppercase text-xs tracking-widest transition-all hover:bg-red-900/20"
          >
            Zapisz się na kurs
          </Link>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/5 pt-8 text-center text-xs font-bold uppercase tracking-widest text-gray-600">
        &copy; {new Date().getFullYear()} Firearms Skills Academy. Wszelkie prawa zastrzeżone.
      </div>
    </footer>
  );
};

export default Footer;