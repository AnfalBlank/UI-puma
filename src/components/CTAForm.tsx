"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail } from "lucide-react";

export default function CTAForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    product: "Tangki BBM",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo PUMA, saya ${formData.name} dari ${formData.company}. Saya tertarik dengan produk ${formData.product}. Kebutuhan: ${formData.message}`;
    const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-brand-gray/10 relative overflow-hidden">
      {/* Decorative large text background */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 font-bebas text-[20rem] text-brand-black opacity-30 select-none z-0 pointer-events-none">
        QUOTE
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="bg-brand-black border border-brand-gray/50 rounded-lg shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Contact Info Panel */}
            <div className="lg:col-span-2 bg-gradient-to-br from-brand-orange to-orange-700 p-10 md:p-12 text-white flex flex-col justify-between">
              <div>
                <motion.h3 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="font-bebas text-4xl mb-4"
                >
                  MINTA PENAWARAN
                </motion.h3>
                <p className="font-light text-white/80 mb-10 leading-relaxed">
                  Konsultasikan kebutuhan teknis perusahaan Anda. Tim ahli PUMA akan segera memberikan solusi fabrikasi terbaik dengan harga kompetitif.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 shrink-0" />
                    <div>
                      <h5 className="font-semibold mb-1">Kantor & Workshop</h5>
                      <p className="text-sm text-white/80 font-light">Jl. Industri Raya No. 45, Komplek Industrial Estate, Jakarta Barat</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="shrink-0" />
                    <div>
                      <h5 className="font-semibold mb-1">Telepon</h5>
                      <p className="text-sm text-white/80 font-light">+62 812-3456-7890</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="shrink-0" />
                    <div>
                      <h5 className="font-semibold mb-1">Email</h5>
                      <p className="text-sm text-white/80 font-light">sales@puma-engineering.co.id</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Experience Badge */}
              <div className="mt-12 pt-8 border-t border-white/20 flex items-center justify-between">
                <span className="font-bebas text-2xl">PT PUMA</span>
                <span className="text-sm font-semibold uppercase tracking-wider text-white/80">Est. 2004</span>
              </div>
            </div>

            {/* Form Panel */}
            <div className="lg:col-span-3 p-10 md:p-12 bg-brand-black">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-400">Nama Lengkap *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-brand-gray/30 border border-brand-gray rounded-sm px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-medium text-gray-400">Nama Perusahaan *</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-brand-gray/30 border border-brand-gray rounded-sm px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                      placeholder="PT. ABC Logistik"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-gray-400">Nomor WhatsApp *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-brand-gray/30 border border-brand-gray rounded-sm px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                      placeholder="0812xxxxxx"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="product" className="text-sm font-medium text-gray-400">Kategori Produk *</label>
                    <select
                      id="product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full bg-brand-gray/30 border border-brand-gray rounded-sm px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors appearance-none"
                    >
                      <option className="bg-brand-black text-white" value="Tangki BBM">Tangki BBM</option>
                      <option className="bg-brand-black text-white" value="Dump Truck">Dump Truck</option>
                      <option className="bg-brand-black text-white" value="Wing Box">Wing Box</option>
                      <option className="bg-brand-black text-white" value="Pertashop">Pertashop</option>
                      <option className="bg-brand-black text-white" value="Lainnya">Lainnya / Custom</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-400">Spesifikasi Kebutuhan *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-brand-gray/30 border border-brand-gray rounded-sm px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors resize-none"
                    placeholder="Deskripsikan kapasitas muat, jenis sasis truk yang dimiliki, dsb."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-brand-orange text-white py-4 rounded-sm font-semibold flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors shadow-[0_0_15px_rgba(255,106,0,0.2)]"
                >
                  <Send size={18} />
                  KIRIM PERMINTAAN
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
