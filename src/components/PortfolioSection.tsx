"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const filters = ["Semua", "Tangki BBM", "Dump Truck", "Pertashop"];

const portfolioData = [
  { id: 1, category: "Tangki BBM", title: "Tangki 16.000L Pertamina", img: "https://images.unsplash.com/photo-1586528116311-ad8ed7450900?q=80&w=2070&auto=format&fit=crop" },
  { id: 2, category: "Dump Truck", title: "Heavy Duty Dump 20T", img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" },
  { id: 3, category: "Tangki BBM", title: "Tangki 8.000L Industri", img: "https://images.unsplash.com/photo-1563248359-216a75f110c4?q=80&w=2070&auto=format&fit=crop" },
  { id: 4, category: "Pertashop", title: "Modul Pertashop Gold", img: "https://images.unsplash.com/photo-1542318049-5de13d8d641d?q=80&w=2070&auto=format&fit=crop" },
  { id: 5, category: "Tangki BBM", title: "Tangki Hino 500 24.000L", img: "https://images.unsplash.com/photo-1621506161405-b1a9dbfb6b55?q=80&w=2070&auto=format&fit=crop" },
  { id: 6, category: "Dump Truck", title: "Mining Dump Truck", img: "https://images.unsplash.com/photo-1586864387413-40a1b24147eb?q=80&w=2070&auto=format&fit=crop" },
];

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filteredData = portfolioData.filter(
    (item) => activeFilter === "Semua" || item.category === activeFilter
  );

  return (
    <section id="portfolio" className="py-24 bg-brand-gray/5 border-y border-brand-gray/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bebas text-5xl md:text-6xl text-white mb-2">
              KARYA <span className="text-brand-orange">& PORTFOLIO</span>
            </h2>
            <p className="text-gray-400">Bukti nyata kualitas fabrikasi PUMA di berbagai sektor industri.</p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-5 py-2 rounded-sm text-sm font-semibold transition-all duration-300",
                  activeFilter === filter
                    ? "bg-brand-orange text-white"
                    : "bg-brand-black border border-brand-gray text-gray-400 hover:text-white hover:border-gray-500"
                )}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredData.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group relative aspect-[4/3] rounded-lg overflow-hidden bg-brand-black"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Maximize2 size={20} />
                  </div>
                  <h4 className="font-bebas text-2xl text-white mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {item.title}
                  </h4>
                  <p className="text-brand-orange text-sm font-semibold uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                    {item.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-12 text-center">
           <Link href="/portofolio" className="inline-block border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white transition-colors duration-300 px-8 py-3 rounded-sm font-semibold uppercase tracking-wider text-sm">
             Lihat Semua Portofolio
           </Link>
        </div>
      </div>
    </section>
  );
}
