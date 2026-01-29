// app/kontakt/page.tsx
// Usunąłem import Navbar, bo ustaliliśmy, że jest on już w layout.tsx (żeby się nie dublował)

export default function KontaktPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      
      <section className="bg-neutral-950 py-16 px-6 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-4">
            Strefa <span className="text-red-600">Kontaktu</span>
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lg">
            <div>
              <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-1">Telefon Operacyjny</p>
              <p className="text-2xl font-mono font-bold text-yellow-500">+48 571 390 306</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-1">Poczta Elektroniczna</p>
              <p className="text-2xl font-mono font-bold text-white">biuro@fs-academy.pl</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto py-16 px-6">
        <div className="bg-neutral-900 p-8 md:p-12 border border-white/10 relative">
          {/* Dekoracja */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-red-600"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-yellow-500"></div>

          <h2 className="text-2xl font-black uppercase mb-8">Wyślij Zgłoszenie</h2>
          
          {/* TU SĄ GŁÓWNE ZMIANY: Link Formspree, method="POST" */}
          <form 
            action="https://formspree.io/f/meekkoop" 
            method="POST"
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Imię</label>
                {/* Dodano name="imie" i required */}
                <input 
                  type="text" 
                  name="imie"
                  required
                  placeholder="JAN"
                  className="w-full bg-black border border-white/20 p-4 text-white focus:outline-none focus:border-red-600 transition-colors rounded-none placeholder-gray-700" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Email</label>
                {/* Dodano name="email" i required */}
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="ADRES@EMAIL.PL"
                  className="w-full bg-black border border-white/20 p-4 text-white focus:outline-none focus:border-red-600 transition-colors rounded-none placeholder-gray-700" 
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Treść Wiadomości</label>
              {/* Dodano name="wiadomosc" i required */}
              <textarea 
                name="wiadomosc"
                rows={5} 
                required
                placeholder="WPISZ WIADOMOŚĆ..."
                className="w-full bg-black border border-white/20 p-4 text-white focus:outline-none focus:border-red-600 transition-colors rounded-none placeholder-gray-700"
              ></textarea>
            </div>

            {/* Zmieniono type na "submit" */}
            <button 
              type="submit" 
              className="bg-red-700 text-white font-black uppercase tracking-wider py-4 px-12 hover:bg-red-600 transition-colors w-full md:w-auto shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] cursor-pointer"
            >
              Nadaj Komunikat
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}