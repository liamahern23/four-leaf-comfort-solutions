"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";

// Section links point at the home page; other pages pass home="/" so they lead back to it.
const sectionLinks = [
  { label: "Services", href: "#services" },
  { label: "Our Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#our-work" },
  { label: "FAQ", href: "#faq" },
];

export default function Nav({ home = "" }: { home?: string }) {
  const links = [
    ...sectionLinks.map((l) => ({ ...l, href: home + l.href })),
    { label: "Service Areas", href: "/service-areas" },
    { label: "Guides", href: "/insulation-guides" },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-green/[0.92] backdrop-blur-md shadow-md shadow-black/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-[88px] lg:h-[96px]">
            {/* Logo */}
            <a href="/" className="flex items-center">
              <Image
                src="/images/logo-primary.png"
                alt="Four Leaf Comfort Solutions"
                width={4031}
                height={3685}
                className="h-[64px] lg:h-[80px] w-auto object-contain"
                priority
              />
            </a>

            {/* Desktop nav */}
            <nav className="hidden xl:flex items-center gap-7">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-white text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden xl:flex items-center gap-4 whitespace-nowrap">
              <a
                href="tel:3307528971"
                className="flex items-center gap-2 text-gold/80 hover:text-gold text-sm font-medium transition-colors"
              >
                <Phone size={15} />
                (330) 752-8971
              </a>
              <a
                href="#contact"
                className="bg-gold hover:bg-gold-light text-green-dark text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200"
              >
                Schedule Inspection
              </a>
            </div>

            {/* Mobile: tap-to-call + menu button */}
            <div className="flex xl:hidden items-center gap-2">
              <a
                href="tel:3307528971"
                data-loc="header_mobile"
                aria-label="Call Four Leaf Comfort Solutions at (330) 752-8971"
                className="flex items-center gap-2 bg-gold text-green-dark text-sm font-semibold px-4 py-2.5 rounded-full"
              >
                <Phone size={16} />
                Call
              </a>
              <button
                onClick={() => setOpen(!open)}
                className="text-white p-2"
                aria-label="Toggle menu"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-green-dark pt-20 px-6 xl:hidden"
          >
            <nav className="flex flex-col gap-6 pt-8">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-white/80 hover:text-white text-2xl font-medium tracking-wide border-b border-white/10 pb-6"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 bg-gold text-green-dark text-center font-semibold px-6 py-4 rounded-full text-lg"
              >
                Schedule Free Inspection
              </a>
              <a
                href="tel:3307528971"
                data-loc="mobile_menu"
                className="text-gold/70 text-center text-base"
              >
                (330) 752-8971
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
