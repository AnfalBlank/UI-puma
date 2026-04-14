"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ShieldCheck, CheckCircle } from "lucide-react";

// Simple counter component
function Counter({ from, to, duration = 2, suffix = "" }: { from: number; to: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(from);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    
    let startTime: number;
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percent = Math.min(progress / (duration * 1000), 1);
      
      // Easing function (easeOutExpo)
      const easePercent = percent === 1 ? 1 : 1 - Math.pow(2, -10 * percent);
      
      setCount(Math.floor(from + (to - from) * easePercent));
      
      if (percent < 1) {
        animationFrame = requestAnimationFrame(updateCounter);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [from, to, duration, inView]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
}

export default function TrustSection() {
  const certifications = [
    { name: "ISO 9001:2015", icon: Award, desc: "Quality Management" },
    { name: "Vendor Pertamina", icon: ShieldCheck, desc: "Sertifikasi Resmi" },
    { name: "UL Certified", icon: CheckCircle, desc: "International Standard" },
  ];

  return (
    <section id="trust" className="py-20 bg-brand-gray/30 border-y border-brand-gray relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Animated Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-bebas text-5xl md:text-7xl text-brand-orange mb-2 text-shadow-sm">
              <Counter from={0} to={20} suffix="+" />
            </h3>
            <p className="text-gray-400 font-semibold uppercase tracking-widest text-sm md:text-base">Tahun Pengalaman</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-bebas text-5xl md:text-7xl text-white mb-2">
              <Counter from={0} to={500} suffix="+" />
            </h3>
            <p className="text-gray-400 font-semibold uppercase tracking-widest text-sm md:text-base">Proyek Selesai</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="font-bebas text-5xl md:text-7xl text-white mb-2">
              <Counter from={0} to={100} suffix="+" />
            </h3>
            <p className="text-gray-400 font-semibold uppercase tracking-widest text-sm md:text-base">Klien Industri</p>
          </motion.div>
        </div>

        {/* Certifications */}
        <div className="border-t border-brand-gray/50 pt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-4 bg-brand-black/50 p-6 rounded-md border border-brand-gray/50 hover:border-brand-orange transition-colors"
            >
              <div className="w-14 h-14 bg-brand-orange/10 text-brand-orange rounded-full flex items-center justify-center shrink-0">
                <cert.icon size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">{cert.name}</h4>
                <p className="text-sm text-gray-400">{cert.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Marquee Placeholder */}
        <div className="mt-20 overflow-hidden relative w-full">
          {/* Fading Edges */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-brand-black/50 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-brand-black/50 to-transparent z-10" />
          
          <div className="flex gap-16 items-center whitespace-nowrap animate-[marquee_20s_linear_infinite]">
            {/* Dummy Client Text since we don't have images */}
            {["PERTAMINA", "CHEVRON", "TRAKINDO", "BUMA", "PAMA", "BP", "PETRONAS"].map((client, i) => (
              <span key={`${client}-${i}`} className="font-bebas text-4xl text-gray-500/50 hover:text-white transition-colors duration-300">
                {client}
              </span>
            ))}
             {["PERTAMINA", "CHEVRON", "TRAKINDO", "BUMA", "PAMA", "BP", "PETRONAS"].map((client, i) => (
              <span key={`${client}-dup-${i}`} className="font-bebas text-4xl text-gray-500/50 hover:text-white transition-colors duration-300">
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
