import type { Metadata} from "next";
import { Geist, Geist_Mono} from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechStore - Tu tienda de tecnología en línea",
  description: "Desarrollada con Next.js y TaypeScript.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900`}>
        
        {/* BARRA DE NAVEGACIÓN GLOBAL */}
        <nav className="bg-white border-b border-slate-200 py-4 px-8 sticky top-0 z-50 shadow-sm">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-black tracking-tight text-blue-600">
              ⚡ TechStore
            </Link>
            <div className="space-x-6 text-sm font-medium">
              <Link href="/" className="text-slate-600 hover:text-blue-600 transition-colors">
                Tienda
              </Link>
              <Link href="/contacto" className="text-slate-600 hover:text-blue-600 transition-colors">
                Soporte / Contacto
              </Link>
            </div>
          </div>
        </nav>

        {/* Aquí se inyectan las páginas de tu app (page.tsx) de forma dinámica */}
        <div className="pt-6">
          {children}
        </div>

      </body>
    </html>
  );
}