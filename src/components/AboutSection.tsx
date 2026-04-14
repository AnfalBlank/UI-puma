"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    "Kualitas Material Terbaik",
    "Tim Engineering Tersertifikasi",
    "Ketepatan Waktu Pengerjaan",
    "Layanan Purna Jual & Garansi",
  ];

  return (
    <section id="about" className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual/Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image Base */}
            <div className="aspect-[4/5] md:aspect-square w-full relative rounded-lg overflow-hidden border border-brand-gray/50">
              <img
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop"
                alt="Workshop PT PUMA"
                className="object-cover w-full h-full opacity-80 hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
            </div>

            {/* Floating Experience Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-8 -right-8 md:-right-12 bg-brand-orange text-white p-6 md:p-8 rounded-sm shadow-[0_0_30px_rgba(255,106,0,0.4)] hidden sm:block"
            >
              <div className="font-bebas text-6xl mb-1">20+</div>
              <div className="uppercase tracking-wider font-semibold text-sm max-w-[120px] leading-tight">
                Tahun Pengalaman
              </div>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-bebas text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              SOLUSI <span className="text-brand-orange">ENGINEERING</span> KELAS NASIONAL
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6 font-light">
              PT Prima Usaha Mitra Abadi adalah perusahaan terdepan di Indonesia yang berfokus pada pembuatan 
              dan karoseri tangki, dump truck, dan wing box berkualitas tinggi. Kami didukung oleh fasilitas workshop modern 
              dan tenaga terampil tersertifikasi.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light">
              Kepercayaan klien dari sektor Oil & Gas hingga Logistik menjadikan kami terus berinovasi 
              dalam memastikan standar ketahanan dan keamanan produk secara presisi.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 text-white font-medium"
                >
                  <div className="w-6 h-6 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
