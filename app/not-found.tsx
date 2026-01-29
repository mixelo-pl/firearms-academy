import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-black text-white text-center px-4">
      
      <h1 className="text-9xl font-black text-red-600 mb-4 tracking-tighter opacity-80 select-none">
        404
      </h1>
      
      <div className="bg-yellow-500 text-black px-4 py-1 font-bold uppercase tracking-widest text-sm mb-8 skew-x-[-10deg]">
        Błąd Operacyjny
      </div>

      <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6">
        Nie odnaleziono celu
      </h2>
      
      <p className="text-gray-400 max-w-md mx-auto mb-10">
        Strona, której szukasz, została wycofana z terenu działań lub nigdy nie istniała. Wracaj do bazy.
      </p>

      <Link 
        href="/" 
        className="bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-bold uppercase tracking-wider transition-all skew-x-[-10deg]"
      >
        Powrót do Bazy
      </Link>

    </div>
  );
}