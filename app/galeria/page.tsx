"use client";
import Navbar from "../components/Navbar";
import { useState } from "react";

// Lista Twoich plików
const PHOTOS = [
  "/1.jpg",
  "/2.jpg",
  "/3.jpg",
  "/4.jpg"
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-black">
      

      {/* HEADER */}
      <section className="bg-neutral-950 py-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,0,0,0.05)_25%,rgba(255,0,0,0.05)_50%,transparent_50%,transparent_75%,rgba(255,0,0,0.05)_75%,rgba(255,0,0,0.05)_100%)] bg-[size:20px_20px]"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4">
            Strefa <span className="text-red-600">Działań</span>
          </h1>
          <p className="text-gray-500 font-bold tracking-widest uppercase text-sm">
            Zobacz jak szkolimy
          </p>
        </div>
      </section>

      {/* GRID ZDJĘĆ */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PHOTOS.map((src, index) => (
            <div 
              key={index}
              onClick={() => setSelectedImage(src)}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden border border-white/10 hover:border-yellow-500 transition-colors bg-neutral-900"
            >
              {/* Zdjęcie */}
              <img 
                src={src} 
                alt={`Galeria FSA - zdjęcie ${index + 1}`} 
                className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0 grayscale opacity-80 group-hover:opacity-100"
              />
              
              {/* Overlay (Nakładka z ikoną lupy) */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <div className="border border-yellow-500 p-4 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300">
                    <svg className="w-8 h-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX (Modal pełnoekranowy) */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* Przycisk Zamknij */}
          <button className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors z-50">
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Obraz */}
          <div className="relative max-w-6xl max-h-[90vh] border-2 border-white/10 shadow-2xl bg-black" onClick={(e) => e.stopPropagation()}>
             <img 
               src={selectedImage} 
               alt="Powiększenie" 
               className="max-h-[85vh] w-auto object-contain"
             />
             {/* Ozdobne narożniki "Taktyczne" */}
             <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-red-600"></div>
             <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-yellow-500"></div>
          </div>
        </div>
      )}

    </main>
  );
}