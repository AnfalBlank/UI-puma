"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, Download } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Video/Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-black/70 z-10" /> {/* Dark Overlay */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
          poster="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
        >
          {/* Replace with actual video URL later */}
          <source src="https://cdn.pixabay.com/video/2021/08/04/83864-584742540_large.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="font-bebas text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6 tracking-wide drop-shadow-2xl">
            PABRIK <span className="text-brand-orange">TANGKI INDONESIA</span> & KAROSERI TERPERCAYA
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Berpengalaman lebih dari 20 tahun memberikan solusi engineering kelas nasional untuk kebutuhan Oil & Gas, Logistik, dan Pertambangan.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="w-full sm:w-auto bg-brand-orange text-white px-8 py-4 rounded-sm font-semibold flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-[0_0_20px_rgba(255,106,0,0.4)] hover:shadow-[0_0_30px_rgba(255,106,0,0.6)]"
            >
              Minta Penawaran <ArrowRight size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/6281234567890" 
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-transparent border border-white text-white px-8 py-4 rounded-sm font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              <MessageSquare size={20} /> Konsultasi WA
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/company-profile.pdf"
              download
              className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-sm font-semibold flex items-center justify-center gap-2 hover:bg-white text-brand-black hover:text-black transition-colors"
            >
              <Download size={20} /> Download Profil
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator down */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
      >
        <span className="text-gray-400 text-sm mb-2 uppercase tracking-widest font-semibold text-xs">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-[1px] h-12 bg-gradient-to-b from-brand-orange to-transparent"
        />
      </motion.div>
    </section>
  );
}
