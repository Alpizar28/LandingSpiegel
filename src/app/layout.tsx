import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Dr. Juan Ramón Spiegel T. | Especialista en Ortodoncia en Chiriquí",
  description: "Clínica Dental Premium del Dr. Juan Ramón Spiegel T. Ortodoncia especializada, limpieza dental y cirugías menores en David, Chiriquí. Atención acogedora y profesional.",
  keywords: ["Dentista David Chiriquí", "Ortodoncia Chiriquí", "Dr. Juan Ramón Spiegel", "Clínica Dental David", "Limpieza dental David"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
