import { Factory, Globe, Mail, Send } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-brand-gray/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 group mb-6">
              <div className="w-10 h-10 bg-brand-orange text-white flex items-center justify-center rounded-sm shrink-0">
                <Factory size={24} />
              </div>
              <span className="font-bebas text-2xl tracking-wider text-white leading-none">
                PT. PRIMA USAHA MITRA ABADI<span className="text-brand-orange">.</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              PT Prima Usaha Mitra Abadi adalah pionir fabrikasi tangki, dump truck, dan karoseri industri dengan standar mutu internasional dan pengalaman lebih dari 20 tahun.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-gray/30 flex items-center justify-center text-gray-400 hover:bg-brand-orange hover:text-white transition-colors">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-gray/30 flex items-center justify-center text-gray-400 hover:bg-brand-orange hover:text-white transition-colors">
                <Mail size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-gray/30 flex items-center justify-center text-gray-400 hover:bg-brand-orange hover:text-white transition-colors">
                <Send size={18} />
              </a>
            </div>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="font-bebas text-xl text-white mb-6 uppercase tracking-widest">Sitemap</h4>
            <ul className="space-y-3">
              <li><a href="#hero" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Beranda</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Tentang Kami</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Produk Karoseri</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Galeri Portfolio</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">FAQ & Bantuan</a></li>
            </ul>
          </div>

          {/* Products Col (SEO focused) */}
          <div>
            <h4 className="font-bebas text-xl text-white mb-6 uppercase tracking-widest">Produk Utama</h4>
            <ul className="space-y-3">
              <li><a href="#products" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Karoseri Tangki BBM</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Pabrik Tangki Indonesia</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Karoseri Dump Truck Tambang</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Modul Pertashop Resmi</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Custom Wing Box Logistik</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-bebas text-xl text-white mb-6 uppercase tracking-widest">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm">
                <strong className="block text-white mb-1">Workshop & Head Office:</strong>
                Jl. Industri Raya No. 45, Komplek Industrial Estate, Jakarta Barat 11420
              </li>
              <li className="text-gray-400 text-sm">
                <strong className="block text-white mb-1">Sales & Inquiries:</strong>
                sales@puma-engineering.co.id<br />
                +62 812-3456-7890
              </li>
              <li className="pt-2">
                <a href="/company-profile.pdf" download className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange px-4 py-2 text-sm rounded-sm hover:bg-brand-orange hover:text-white transition-colors">
                  Download Profil Perusahaan
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-brand-gray/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} PT Prima Usaha Mitra Abadi. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
