"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Factory } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Kami", href: "/tentang-kami" },
  { name: "Produk", href: "/produk" },
  { name: "Portofolio", href: "/portofolio" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  
  const isDetailPage = pathname !== "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b",
          isScrolled || isDetailPage
            ? "bg-[#0D0D0D]/95 backdrop-blur-md border-[#2B2B2B]/50 py-3"
            : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 md:gap-3 group">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-[#FF6A00] text-white flex items-center justify-center rounded-sm group-hover:bg-white group-hover:text-[#FF6A00] transition-colors shrink-0">
              <Factory size={20} className="md:w-6 md:h-6" />
            </div>
            <span className="font-bebas text-lg md:text-xl lg:text-2xl tracking-wider text-white leading-none whitespace-nowrap">
              PT. PRIMA USAHA MITRA ABADI<span className="text-[#FF6A00]">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={cn(
                      "transition-colors hover:text-[#FF6A00]",
                      pathname === link.href ? "text-[#FF6A00]" : "text-gray-300"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#faq" className="hover:text-[#FF6A00] transition-colors text-gray-300">
                  FAQ
                </Link>
              </li>
            </ul>
            <Link
              href="/#contact"
              className="bg-[#FF6A00] text-white px-6 py-2.5 rounded-sm font-semibold hover:bg-orange-600 transition-colors shadow-[0_0_15px_rgba(255,106,0,0.3)] hover:shadow-[0_0_25px_rgba(255,106,0,0.5)]"
            >
              Minta Penawaran
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0D0D0D]/95 backdrop-blur-xl flex flex-col pt-24 px-6 lg:hidden"
          >
            <ul className="flex flex-col gap-6 text-xl font-medium text-gray-300">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block transition-colors hover:text-[#FF6A00]",
                      pathname === link.href ? "text-[#FF6A00]" : "text-gray-300"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#faq" onClick={() => setIsOpen(false)} className="block hover:text-[#FF6A00] transition-colors text-gray-300">
                  FAQ
                </Link>
              </li>
            </ul>
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="mt-8 bg-[#FF6A00] text-center text-white px-6 py-3 rounded-sm font-semibold hover:bg-orange-600 transition-colors"
            >
              Minta Penawaran
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
