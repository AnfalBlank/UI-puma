"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Building, Focus, MoveRight } from "lucide-react";

export default function TentangKami() {
  const perijinan = [
    { title: "Sertifikasi ISO 9001:2015", desc: "Sistem Manajemen Mutu" },
    { title: "Sertifikasi ISO 45001:2018", desc: "Sistem Manajemen Keselamatan dan Kesehatan Kerja (K3)" },
    { title: "Sertifikasi UL 1746", desc: "Standar Keamanan Underground Tank" },
    { title: "Sertifikasi Merk PUMA", desc: "DID20200009954 Hak Asasi Manusia RI" },
    { title: "Sertifikat Bengkel Karoseri Tertunjuk", desc: "Provinsi Jawa Barat" },
    { title: "Vendor List Pabrikan Tangki", desc: "Resmi terdaftar di PT. Pertamina" },
    { title: "SK Rancang Bangun (SRUT)", desc: "Direktorat Jenderal Perhubungan Darat" },
  ];

  const misi = [
    "Menguasai pasar industri karoseri dan pabrikasi untuk oil & gas di Indonesia.",
    "Memiliki sumber daya manusia yang kompeten di bidangnya.",
    "Memiliki budaya dan bisnis kerja yang beretika dan professional.",
    "Senantiasa melakukan pengembangan sumber daya manusia dan teknologi yang berkelanjutan.",
    "Menetapkan dan menerapkan Sistem Manajemen Standar Internasional ISO (9001:2015 & 45001:2018).",
  ];

  return (
    <div className="pt-24 pb-20 bg-brand-black">
      {/* Page Header */}
      <div className="container mx-auto px-6 md:px-12 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <div className="inline-block bg-brand-gray/30 border border-brand-gray px-4 py-1.5 rounded-full text-brand-orange text-xs font-semibold uppercase tracking-widest mb-6">
            Company Profile
          </div>
          <h1 className="font-bebas text-5xl md:text-7xl lg:text-8xl text-white mb-6">
            PT. PRIMA USAHA <span className="text-brand-orange">MITRA ABADI</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed">
            Berdiri sejak tahun 2001, kami berdedikasi menjadi mitra terpercaya dalam 
            menyediakan solusi andal dan produk karoseri berkualitas tinggi untuk menunjang kemajuan bisnis Anda.
          </p>
        </motion.div>
      </div>

      {/* Visi Misi */}
      <section className="py-16 bg-brand-gray/10 border-y border-brand-gray/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-sm bg-brand-orange/20 text-brand-orange flex items-center justify-center">
                  <Focus size={24} />
                </div>
                <h2 className="font-bebas text-4xl text-white">VISI KAMI</h2>
              </div>
              <h3 className="text-2xl lg:text-3xl font-semibold text-white leading-snug">
                Menjadi perusahaan terdepan dalam industri karoseri dan pabrikasi untuk oil & gas di Indonesia.
              </h3>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-sm bg-brand-orange/20 text-brand-orange flex items-center justify-center">
                  <MoveRight size={24} />
                </div>
                <h2 className="font-bebas text-4xl text-white">MISI KAMI</h2>
              </div>
              <ul className="space-y-4">
                {misi.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-400">
                    <div className="w-6 h-6 rounded-full bg-brand-orange/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={14} className="text-brand-orange" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Perkembangan & Relokasi */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative rounded-lg overflow-hidden border border-brand-gray/50 group"
            >
              <img 
                src="https://images.unsplash.com/photo-1563986768494-4dee2763ff0f?q=80&w=2000&auto=format&fit=crop" 
                alt="Rencana Relokasi Pabrik 2026"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="inline-block bg-[#25D366] text-white px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider mb-2">TARGET 2026</div>
                <h3 className="font-bebas text-3xl text-white mb-2">RELOKASI PURWAKARTA</h3>
                <p className="text-gray-300 text-sm">3x Lipat Kapasitas Produksi | 12.130 m² Luas Lahan</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h2 className="font-bebas text-5xl md:text-6xl text-white mb-6">
                PERKEMBANGAN <span className="text-brand-orange">PERUSAHAAN</span>
              </h2>
              <p className="text-gray-400 font-light leading-relaxed mb-8">
                Seiring dengan permintaan pelanggan yang semakin meningkat dari seluruh jaringan industri 
                nasional, PT. PRIMA USAHA MITRA ABADI akan melaksanakan relokasi fasilitas perusahaan 
                ke lokasi baru yang jauh lebih luas pada tahun 2026 guna mengakomodasi eskalasi kapasitas produksi.
              </p>
              
              <div className="bg-brand-gray/20 border border-brand-gray rounded-sm p-6">
                <h4 className="flex items-center gap-2 text-white font-bold mb-4 uppercase tracking-wider text-sm"><Building size={18} className="text-brand-orange" /> Fasilitas Baru (2026)</h4>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center pb-2 border-b border-brand-gray/50">
                    <span className="text-gray-400 text-sm">Lokasi</span>
                    <span className="text-white text-sm font-semibold text-right max-w-[200px]">Cikopo, Purwakarta, Jawa Barat</span>
                  </li>
                  <li className="flex justify-between items-center pb-2 border-b border-brand-gray/50">
                    <span className="text-gray-400 text-sm">Luas Lahan</span>
                    <span className="text-white text-sm font-semibold">12,130.88 m²</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Target Operasional</span>
                    <span className="text-brand-orange text-sm font-bold">2026</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sertifikasi */}
      <section className="py-20 bg-brand-gray/5 border-t border-brand-gray/30">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-bebas text-5xl md:text-6xl text-white mb-4">
              PERIZINAN & <span className="text-brand-orange">SERTIFIKASI MUTU</span>
            </h2>
            <p className="text-gray-400 font-light max-w-2xl mx-auto">Kami mematuhi seluruh perundang-undangan dan menjamin kompetensi melalui standarisasi skala nasional dan internasional.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 text-left">
            {perijinan.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-brand-black border border-brand-gray p-6 rounded-sm hover:border-brand-orange/50 transition-colors group"
              >
                <ShieldCheck size={24} className="text-brand-orange mb-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                <h4 className="text-white font-bold mb-2 group-hover:text-brand-orange transition-colors">{item.title}</h4>
                <p className="text-gray-400 text-sm font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
