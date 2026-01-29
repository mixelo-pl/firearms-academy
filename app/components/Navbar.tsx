"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-black/90 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* LOGO */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <Image 
                src="/logo.png" 
                alt="Firearms Skills Academy" 
                width={180} 
                height={60} 
                className="object-contain h-12 w-auto hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>

          {/* MENU DESKTOP */}
          <div className="hidden lg:flex items-center space-x-6">
            {[
              { name: 'Strona Główna', href: '/' },
              { name: 'Pozwolenie na broń', href: '/pozwolenie' },
              { name: 'Szkolenia', href: '/szkolenia' },
              { name: 'Imprezy dla dzieci', href: '/imprezy/dzieci' },
              { name: 'Galeria', href: '/galeria' },
              
            ].map((item) => (
              <Link 
                key={item.name}
                href={item.href} 
                className="text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-red-600 transition-colors relative group py-2"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            {/* CZERWONY PRZYCISK - TERAZ TO KONTAKT */}
            <Link 
              href="/kontakt" 
              className="ml-4 bg-red-700 hover:bg-red-600 text-white text-sm font-black uppercase px-8 py-3 skew-x-[-10deg] transition-transform hover:-translate-y-1 border border-red-500 shadow-[0_0_15px_rgba(220,38,38,0.4)]"
            >
              <span className="block skew-x-[10deg]">Kontakt</span>
            </Link>
          </div>

          {/* PRZYCISK MENU MOBILE (Hamburger) */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="text-white hover:text-red-600 p-2 focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* MENU MOBILE (Rozwijane) */}
      {isMenuOpen && (
        <div className="lg:hidden bg-neutral-950 border-t border-white/10 absolute w-full left-0 top-20 shadow-2xl h-screen">
          <div className="px-6 pt-8 pb-6 space-y-4 flex flex-col items-center">
            {[
              { name: 'Strona Główna', href: '/' },
              { name: 'Pozwolenie na broń', href: '/pozwolenie' },
              { name: 'Szkolenia', href: '/szkolenia' },
              { name: 'Imprezy dla dzieci', href: '/imprezy/dzieci' },
              { name: 'Galeria', href: '/galeria' },
              { name: 'Kontakt', href: '/kontakt' },
            ].map((item) => (
              <Link 
                key={item.name}
                href={item.href} 
                className="block text-xl font-black text-gray-300 hover:text-red-600 uppercase tracking-widest transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;