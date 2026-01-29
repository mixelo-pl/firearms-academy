import Navbar from "../components/Navbar";
import Link from "next/link";

const COURSES = [
  {
    title: "Strzelectwo Sportowe",
    desc: "Podczas zajęć uczestnicy rozwijają umiejętności precyzji, kontroli oddechu i skupienia. Idealne na start.",
    level: "Dla każdego",
    accent: "yellow"
  },
  {
    title: "Strzelectwo Bojowe",
    desc: "Intensywne szkolenie. Taktyka, szybkie reagowanie na zmienne sytuacje, praca na zasłonach.",
    level: "Średniozaawansowany",
    accent: "red"
  },
  {
    title: "Taktyka Czarna (Urban)",
    desc: "CQB - Close Quarters Battle. Czyszczenie pomieszczeń, korytarze, praca w zespole w budynkach.",
    level: "Zaawansowany",
    accent: "red"
  },
  {
    title: "Taktyka Zielona",
    desc: "Działania w lesie. Kamuflaż, patrolowanie, zrywanie kontaktu i nawigacja w terenie.",
    level: "Średniozaawansowany",
    accent: "yellow"
  },
  {
    title: "Taktyka Czerwona",
    desc: "TCCC / Ratownictwo pola walki. Ewakuacja rannych, stazy taktyczne, opatrunki pod ostrzałem.",
    level: "Specjalistyczny",
    accent: "red"
  },
  {
    title: "Bronioznawstwo",
    desc: "Rozkładanie i składanie broni (AR-15, AK, Glock), czyszczenie, konserwacja i aspekty prawne.",
    level: "Teoria + Praktyka",
    accent: "yellow"
  }
];

export default function SzkoleniaPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-black">
      
      
      {/* HEADER */}
      <div className="bg-neutral-950 py-24 px-6 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">
            Nasza <span className="text-red-600">Oferta</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto border-l-4 border-yellow-500 pl-6 text-left md:text-center md:border-l-0 md:border-b-4 md:pb-4 md:pl-0">
            Wybierz szkolenie dopasowane do Twoich potrzeb. Od podstaw po szkolenia specjalistyczne.
          </p>
        </div>
      </div>

      {/* LISTA SZKOLEŃ */}
      <div className="max-w-7xl mx-auto py-20 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course, index) => (
            <div key={index} className="group relative bg-neutral-900 border border-white/10 hover:border-red-600 transition-colors duration-300 flex flex-col p-8">
              {/* Ozdobny narożnik */}
              <div className={`absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 ${course.accent === 'red' ? 'border-red-600' : 'border-yellow-500'} opacity-50 group-hover:opacity-100 transition-all`}></div>
              
              <div className="mb-6">
                <span className={`text-xs font-bold uppercase tracking-widest px-2 py-1 ${course.accent === 'red' ? 'bg-red-900/30 text-red-500' : 'bg-yellow-900/30 text-yellow-500'}`}>
                  {course.level}
                </span>
                <h3 className="text-2xl font-black text-white mt-4 uppercase italic">
                  {course.title}
                </h3>
              </div>

              <div className="flex-grow">
                <p className="text-gray-400 leading-relaxed text-sm">
                  {course.desc}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <Link 
                  href="/kontakt" 
                  className="flex items-center justify-between text-white font-bold uppercase tracking-wider group-hover:text-red-600 transition-colors"
                >
                  <span>Zapisz się</span>
                  <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}