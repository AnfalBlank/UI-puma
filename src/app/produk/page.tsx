"use client";

import { motion } from "framer-motion";
import { Wrench, ArrowRightCircle } from "lucide-react";

export default function ProdukPage() {
  const categories = [
    {
      name: "Storage Tank & Underground",
      desc: "Solusi penyimpanan bahan bakar dan cairan industri dengan standar konstruksi UL 1746.",
      items: [
        { name: "Tangki PST", img: "https://images.unsplash.com/photo-1595861113575-b87c71e981aa?q=80&w=1000&auto=format&fit=crop" },
        { name: "Modular Above Ground", img: "https://images.unsplash.com/photo-1598282361007-88989f6655c6?q=80&w=1000&auto=format&fit=crop" },
        { name: "Underground Double Wall UL 1746", img: "https://images.unsplash.com/photo-1510003051390-53dc04c5520d?q=80&w=1000&auto=format&fit=crop" },
        { name: "Underground Single Wall", img: "https://images.unsplash.com/photo-1563248408-5d2bcba618a8?q=80&w=1000&auto=format&fit=crop" },
      ]
    },
    {
      name: "Dump Truck Series",
      desc: "Bak dump truck tugas berat untuk area pertambangan dan material (Tanah, Batu, Pasir, Batubara).",
      items: [
        { name: "Tensuki TYPE KRM-143 / 201", img: "https://images.unsplash.com/photo-1594957657960-91a92a54b391?q=80&w=1000&auto=format&fit=crop" },
        { name: "Aero Scoop End Tensuki", img: "https://images.unsplash.com/photo-1586528116311-ad8ed7450900?q=80&w=1000&auto=format&fit=crop" },
      ]
    },
    {
      name: "Box Steel & Aluminium",
      desc: "Karoseri logistik kendaraan tertutup untuk keamanan angkutan industri dari cuaca dan pencurian.",
      items: [
        { name: "Box Aluminium Hi-Wing Hydraulic", img: "https://images.unsplash.com/photo-1586864387789-228fff137f75?q=80&w=1000&auto=format&fit=crop" },
        { name: "Box Steel Vertical / Standard", img: "https://images.unsplash.com/photo-1592837943896-bc7b3ccb0dae?q=80&w=1000&auto=format&fit=crop" },
        { name: "Box Unit Dagang", img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1000&auto=format&fit=crop" },
      ]
    },
    {
      name: "Mobil Tangki Khusus",
      desc: "Sistem transportasi cairan esensial untuk air, kimia, BBM Pertamina, Crude Palm Oil, hingga tangki aspal.",
      items: [
        { name: "Tangki Vacum & Aspal", img: "https://images.unsplash.com/photo-1605384668470-3d142cbba24e?q=80&w=1000&auto=format&fit=crop" },
        { name: "Semitrailer BBM Pertamina", img: "https://images.unsplash.com/photo-1542318049-5de13d8d641d?q=80&w=1000&auto=format&fit=crop" },
        { name: "Tangki Crude Palm Oil & Kimia", img: "https://images.unsplash.com/photo-1563248359-216a75f110c4?q=80&w=1000&auto=format&fit=crop" },
      ]
    },
    {
      name: "Produk Khusus Lainnya",
      desc: "Truk modifikasi spesifik, Logging, Self Loader, dan modul terpadu Pertashop sistem POS.",
      items: [
        { name: "Pertashop (Pertamina Shop)", img: "https://images.unsplash.com/photo-1627689974244-a15d5ec25cca?q=80&w=1000&auto=format&fit=crop" },
        { name: "Self Loader & Logging", img: "https://images.unsplash.com/photo-1586864387413-40a1b24147eb?q=80&w=1000&auto=format&fit=crop" },
        { name: "Flatform Crane & Tail Lift", img: "https://images.unsplash.com/photo-1621506161405-b1a9dbfb6b55?q=80&w=1000&auto=format&fit=crop" },
      ]
    }
  ];

  const services = [
    "Jasa CNC Laser Cutting bebagai bentuk/Custom (Untuk Gerbang, Pagar & Dekorasi)",
    "Jasa Pengecatan & Reparasi",
    "Jasa rekondisi Karoseri (Perbaikan Unit Lama)",
    "Jasa Modifikasi Karoseri (Modifikasi kapasitas Tangki)",
    "Jasa Powder Coating & Bending Plate",
    "Jasa Roll Plate (Maksimal ketebalan 10 mm)",
    "Jasa Pembuatan Aksesoris (Sparkboard, Perisai Kolong, Bumper Belakang)",
  ];

  return (
    <div className="pt-24 pb-20 bg-brand-black min-h-screen">
      {/* Page Header */}
      <div className="container mx-auto px-6 md:px-12 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <div className="inline-block bg-brand-gray/30 border border-brand-gray px-4 py-1.5 rounded-full text-brand-orange text-xs font-semibold uppercase tracking-widest mb-6">
            Katalog Lengkap
          </div>
          <h1 className="font-bebas text-5xl md:text-7xl lg:text-8xl text-white mb-6">
            PRODUK <span className="text-brand-orange">& KAROSERI</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed">
            Menghadirkan rangkaian solusi tangki, dump truck, mixer, dan wing box berkualitas keamanan tingkat tinggi 
            mulai dari standar komersil hingga regulasi ketat Pertamina.
          </p>
        </motion.div>
      </div>

      {/* Categories Loop */}
      <div className="container mx-auto px-6 md:px-12 space-y-24 mt-12">
        {categories.map((cat, index) => (
          <section key={index} className="pt-12 border-t border-brand-gray/30">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2 className="font-bebas text-4xl lg:text-5xl text-white mb-3">{cat.name}</h2>
              <p className="text-gray-400 max-w-3xl">{cat.desc}</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cat.items.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative overflow-hidden rounded-md bg-brand-gray/10 border border-brand-gray/50 hover:border-brand-orange/50 transition-colors"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-brand-black">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5 bg-gradient-to-t from-brand-black via-brand-black/95 to-transparent relative z-10 -mt-10">
                    <h4 className="text-white font-semibold flex items-center justify-between text-lg group-hover:text-brand-orange transition-colors">
                      {item.name}
                      <ArrowRightCircle size={18} className="opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-2 group-hover:translate-x-0 transition-transform" />
                    </h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Jasa Tambahan Section */}
      <section className="mt-32 pb-16">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-gray/10 border border-brand-orange/30 rounded-lg p-10 lg:p-16 relative overflow-hidden"
          >
            <div className="absolute right-0 top-0 opacity-5 pointer-events-none scale-150 transform -translate-y-10 translate-x-20">
               <Wrench size={400} />
            </div>

            <div className="relative z-10 max-w-4xl">
              <h2 className="font-bebas text-4xl lg:text-5xl text-brand-orange mb-6">PESANAN KHUSUS & JASA</h2>
              <p className="text-gray-400 mb-10 text-lg">
                Selain memproduksi kendaraan karoseri jadi, PT. PRIMA USAHA MITRA ABADI menerima modifikasi pesanan khusus 
                dan layanan perbaikan untuk memenuhi kebutuhan operasional mendesak di industri Anda.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                {services.map((service, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2.5 shrink-0" />
                    <span className="text-gray-300 leading-relaxed font-light">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
