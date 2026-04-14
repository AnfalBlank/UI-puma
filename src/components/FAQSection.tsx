"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Apakah PUMA menerima pesanan custom sesuai desain perusahaan?",
    answer: "Ya, kami menerima pesanan karoseri custom. Tim engineering kami akan berdiskusi dengan Anda untuk menyesuaikan desain struktural yang aman, mematuhi regulasi, dan sesuai kebutuhan operasional lapangan.",
  },
  {
    question: "Berapa lama waktu pengerjaan untuk satu unit Dump Truck?",
    answer: "Rata-rata waktu pengerjaan (lead time) untuk dump truck standar berkisar antara 14 hingga 21 hari kerja, tergantung pada antrean produksi dan spesifikasi material.",
  },
  {
    question: "Apakah material bajanya menggunakan SNI?",
    answer: "Tentu. Kami hanya menggunakan plat baja bersertifikat SNI dan standar internasional (seperti Krakatau Steel) untuk memastikan durabilitas dan keamanan maksimal.",
  },
  {
    question: "Apakah PUMA merupakan vendor resmi Pertamina untuk Tangki BBM?",
    answer: "Ya, PT Prima Usaha Mitra Abadi adalah vendor tersertifikasi yang masuk dalam daftar rekanan penyedia karoseri tangki BBM standar Pertamina.",
  },
  {
    question: "Bagaimana sistem garansi yang diberikan?",
    answer: "Kami memberikan garansi fabrikasi selama 6 hingga 12 bulan (tergantung produk), yang mencakup perbaikan akibat kegagalan las atau struktural di bawah penggunaan normal.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Structured Data for SEO FAQs
  const schemaFAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-24 bg-brand-black relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }}
      />
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bebas text-5xl md:text-6xl text-white mb-4"
          >
            FREQUENTLY ASKED <span className="text-brand-orange">QUESTIONS</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 font-light text-lg"
          >
            Pertanyaan yang sering diajukan seputar layanan fabrikasi kami.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className={cn(
                  "border rounded-sm overflow-hidden transition-colors duration-300",
                  isOpen ? "border-brand-orange bg-brand-gray/30" : "border-brand-gray bg-brand-black hover:border-gray-600"
                )}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-semibold text-white text-lg pr-8">{faq.question}</span>
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300",
                      isOpen ? "bg-brand-orange text-white rotate-180" : "bg-brand-gray/50 text-gray-400"
                    )}
                  >
                    <ChevronDown size={20} />
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
