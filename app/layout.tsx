import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar"; // Import Navbara
import Footer from "./components/Footer"; // Import Footera

const inter = Inter({ subsets: ["latin"] });

// KONFIGURACJA SEO I IKONY
export const metadata: Metadata = {
  title: "Firearms Skills Academy | Szkolenia Strzeleckie i Survival",
  description: "Profesjonalne szkolenia z obsługi broni, taktyka czarna i zielona, survival oraz imprezy integracyjne. Dołącz do najlepszych. Zdobądź pozwolenie na broń.",
  icons: {
    icon: '/favicon.ico', // To sprawia, że Twoje logo pojawi się na karcie przeglądarki
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`${inter.className} bg-black text-white antialiased flex flex-col min-h-screen`}>
        {/* Navbar - widoczny na każdej stronie */}
        <Navbar /> 
        
        {/* Treść strony (rozciąga się, żeby wypchnąć stopkę na dół) */}
        <div className="flex-grow">
          {children}
        </div>

        {/* Stopka - widoczna na każdej stronie */}
        <Footer />
      </body>
    </html>
  );
}