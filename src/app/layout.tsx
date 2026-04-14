import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "PT. PRIMA USAHA MITRA ABADI | Karoseri Tangki & Dump Truck",
  description: "Perusahaan engineering kelas nasional, pabrik tangki indonesia, karoseri tangki BBM, dump truck, dan wing box berpengalaman 20+ tahun.",
  keywords: ["karoseri tangki bbm", "pabrik tangki indonesia", "dump truck karoseri", "vendor pertamina tangki", "PT. PRIMA USAHA MITRA ABADI"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${bebasNeue.variable}`}>
      <body className="min-h-screen bg-brand-black text-brand-white selection:bg-brand-orange selection:text-white flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
