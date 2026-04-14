"use client";

import { motion } from "framer-motion";
import { ArrowRight, Container, Truck, Fuel } from "lucide-react";
import Link from "next/link";

export default function ProductSection() {
  const products = [
    {
      id: "tangki",
      title: "Karoseri Tangki",
      desc: "Tangki penyimpanan dan transportasi standar Pertamina dan industri.",
      image: "https://images.unsplash.com/photo-1605384668470-3d142cbba24e?q=80&w=2070&auto=format&fit=crop",
      icon: Container,
    },
    {
      id: "dump-truck",
      title: "Dump Truck",
      desc: "Bak dump truck tugas berat untuk area pertambangan dan material.",
      image: "https://images.unsplash.com/photo-1594957657960-91a92a54b391?q=80&w=2000&auto=format&fit=crop",
      icon: Truck,
    },
    {
      id: "wing-box",
      title: "Wing Box",
      desc: "Karoseri wing box logistik yang aman, luas, dan mudah diakses.",
      image: "https://images.unsplash.com/photo-1586864387789-228fff137f75?q=80&w=2070&auto=format&fit=crop",
      icon: Truck,
    },
    {
      id: "pertashop",
      title: "Pertashop",
      desc: "Modul Pertashop resmi dengan keamanan tingkat tinggi & terstandarisasi.",
      image: "https://images.unsplash.com/photo-1627689974244-a15d5ec25cca?q=80&w=2070&auto=format&fit=crop",
      icon: Fuel,
    },
  ];

  return (
    <section id="products" className="py-24 bg-brand-gray/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bebas text-5xl md:text-6xl text-white mb-4"
          >
            PRODUK <span className="text-brand-orange">UNGGULAN KAMI</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto font-light text-lg"
          >
            Diproduksi dengan presisi tinggi menggunakan plat baja berkualitas kuat untuk menunjang aktivitas berat.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-brand-black rounded-lg overflow-hidden border border-brand-gray hover:border-brand-orange/50 transition-colors duration-300"
            >
              {/* Image Container with Hover Scale */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-brand-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <div className="absolute top-4 right-4 z-20 w-10 h-10 bg-brand-black/80 backdrop-blur-sm flex items-center justify-center rounded-sm text-brand-orange border border-brand-gray group-hover:border-brand-orange transition-colors">
                  <product.icon size={20} />
                </div>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>

              {/* Content Content Info */}
              <div className="p-6 relative z-20 bg-gradient-to-t from-brand-black to-brand-black/95">
                <h3 className="font-bebas text-2xl text-white mb-2 group-hover:text-brand-orange transition-colors">
                  {product.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                  {product.desc}
                </p>
                <Link
                  href="/produk"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-brand-orange transition-colors uppercase tracking-wider"
                >
                  Lihat Detail <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
