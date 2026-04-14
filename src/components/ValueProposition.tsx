"use client";

import { motion } from "framer-motion";
import { Settings, Shield, Clock, Zap, ThumbsUp, Wrench } from "lucide-react";

export default function ValueProposition() {
  const values = [
    { icon: Shield, title: "Material Tersertifikasi", desc: "Menggunakan plat baja SNI dan standar internasional untuk ketahanan maksimal." },
    { icon: Settings, title: "Teknologi Presisi", desc: "Proses fabrikasi menggunakan mesin potong dan las otomatis (CNC & Robot Welding)." },
    { icon: Clock, title: "Tepat Waktu", desc: "Komitmen tinggi pada deadline project untuk meminimalisir downtime operasional Anda." },
    { icon: Zap, title: "Custom Design", desc: "Desain tangki & karoseri disesuaikan dengan kebutuhan dan regulasi spesifik muatan." },
    { icon: ThumbsUp, title: "Quality Control Ketat", desc: "Setiap unit melewati uji kebocoran (leak test) dan NDT sebelum serah terima." },
    { icon: Wrench, title: "After Sales Service", desc: "Layanan perbaikan, maintenance, dan garansi resmi untuk semua unit produksi kami." },
  ];

  return (
    <section id="value" className="py-24 bg-brand-black relative">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 z-0" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
          <div className="md:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <h2 className="font-bebas text-5xl md:text-6xl text-white mb-6">
                MENGAPA MEMILIH <span className="text-brand-orange">PUMA</span>?
              </h2>
              <p className="text-gray-400 mb-8 text-lg font-light">
                Sebagai pionir dalam fabrikasi manufacture, kami memberikan lebih dari sekadar produk. Kami menghadirkan <strong>keandalan, keamanan, dan efisiensi</strong> untuk bisnis Anda.
              </p>
              <div className="w-20 h-1 bg-brand-orange mb-8" />
            </motion.div>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-start gap-5 group"
              >
                <div className="w-14 h-14 bg-brand-gray/50 rounded-sm flex items-center justify-center text-brand-orange shrink-0 border border-brand-gray group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-1">
                  <val.icon size={26} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors duration-300">
                    {val.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
