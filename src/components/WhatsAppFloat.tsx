"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const waUrl = "https://wa.me/6281234567890?text=Halo%20PUMA%2C%20saya%20ingin%20berkonsultasi%20mengenai%20pembuatan%20karoseri.";

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] flex items-center justify-center group"
    >
      <MessageCircle size={32} />
      {/* Pulse effect */}
      <span className="absolute w-full h-full rounded-full border border-[#25D366] animate-ping opacity-75" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-brand-black text-white text-sm font-medium py-2 px-4 rounded-sm shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat via WhatsApp
      </span>
    </motion.a>
  );
}
