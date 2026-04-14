"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import PortfolioSection from "@/components/PortfolioSection";

const partners = [
  "ALDIKA PUTERA MITRA UTAMA PT", "AIR KAPUAS KALBAR PT", "ALMIRA DISTRIBUSI DAN GAS PT", 
  "ANGGUN ADI SENTOSA PT", "ANUGRAH SURYA KENCANA MAKMUR PT", "ARTHA BUMI KHATULISTIWA PT", 
  "ARTHA MULIA BETON PT", "BUMI PUTRA RESOURCES PT", "CAHAYA MORICA PT", "DUL JAYA SEMPURNA PT", 
  "EASCOT INDONESIA PT", "EDGAR SUKSES TAYAN PT", "FEMALINDO KARYA SEJAHTERA PT", 
  "FRICO PRIMA KALBAR PT", "GAYA MAKMUR MOBIL PT", "HAMPARAN MASAWIT BANGUN PERSADA PT", 
  "INTILINGGA SUKSES PT", "KARYA LUHUR SEJATI PT", "KEDAMIN JAYA PT", "KHAIRUL SAPUTRA JAYA PT",
  "LEMATANG MANDIRI GROUP PT", "MALUKU INDAH PT", "MASINTON NUSA PERKASA PT", "MENARA HASIL JAYA PT",
  "MITAMAL UTARA PT", "MUSDALIFA KARYA MANDIRI PT", "MUSTIKA DAYA AIR KAPUAS KALBAR PT",
  "MUTIARA BUDI GUNA PT", "PEMALINDO KARYA SEJAHTERA PT", "PUTRA MAROS JAYA ABADI PT",
  "RAMA KAPUAS INDAH PT", "RODAMAS MAKMUR MOTOR PT", "SADIKUN NIAGAMAS RAYA PT", 
  "SINERGI INTERNASIONAL PERKASA PT", "SUDI MULYO ROTUA MIGASTRACO PT", "SUKSES BANGUN PERSADA PT",
  "SURYAMAS CIPTA PERKASA PT", "WANA SAWIT SUBUR LESATARI PT", "WIRA TAMA CEMERLANG PT", "YUSUF ALDI LAKSANA PT"
];

export default function PortofolioPage() {
  return (
    <div className="bg-brand-black min-h-screen pt-24 pb-20">
      {/* Resusing the existing Portfolio Gallery Component to keep consistency */}
      <PortfolioSection />

      {/* Testimoni Klien */}
      <section className="py-24 bg-brand-gray/10 border-y border-brand-gray/30 relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center mb-16"
          >
            <Quote size={48} className="text-brand-orange mb-6" />
            <h2 className="font-bebas text-5xl text-white mb-2">APA KATA <span className="text-brand-orange">MEREKA?</span></h2>
            <div className="w-16 h-1 bg-brand-orange" />
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-brand-black/80 backdrop-blur-sm border border-brand-gray/50 rounded-lg p-10 md:p-14 md:text-center relative"
            >
              <p className="text-gray-300 md:text-xl font-light italic leading-loose mb-10">
                &quot;Saya sangat puas dengan pelayanan dan kualitas Dump Truck yang kami terima dari PT. Prima Usaha Mitra Abadi. Dump Truck yang kami pesan telah beroperasi lebih dari 2 Tahun dan selama periode tersebut, kami tidak mengalami kendala atau kerusakan berarti. Harapan saya, PT. Prima Usaha Mitra Abadi dapat terus mempertahankan kualitas produk.&quot;
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="w-16 h-16 rounded-full bg-brand-gray overflow-hidden border-2 border-brand-orange shrink-0">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop" alt="Bpk Sulfan Hidayat" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
                </div>
                <div className="md:text-left">
                  <h4 className="text-white font-bold text-lg mb-1">SULFAN HIDAYAT</h4>
                  <p className="text-brand-orange text-xs font-semibold uppercase tracking-wider mb-0.5">PIMPINAN PROYEK - PT. LUBUK UTAMA GRANIT</p>
                  <p className="text-gray-500 text-xs font-light">Sebertung, Kab. Langkat, Sumatera Utara</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mitra Kami */}
      <section className="py-24 bg-brand-black">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-bebas text-5xl md:text-6xl text-white mb-4"
            >
              LEBIH DARI <span className="text-brand-orange">40+ MITRA</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 font-light text-lg"
            >
              Dipercaya oleh puluhan korporasi ternama di sektor Migas, Tambang, dan Logistik.
            </motion.p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.03
                }
              }
            }}
            className="flex flex-wrap justify-center gap-4"
          >
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 }
                }}
                whileHover={{ scale: 1.05, backgroundColor: "#FF6A00", color: "#FFFFFF", borderColor: "#FF6A00" }}
                className="bg-brand-gray/10 border border-brand-gray/30 text-gray-400 px-5 py-3 rounded-sm text-xs font-semibold tracking-wider uppercase transition-colors cursor-default"
              >
                {partner}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
}
