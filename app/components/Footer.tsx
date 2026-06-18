"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

const navLinks = [
  { name: "Home",         href: "#home" },
  { name: "About",        href: "#about" },
  { name: "Services",     href: "#services" },
  { name: "Work",         href: "#work" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact",      href: "#contact" },
];

// ── Inline SVG social icons ──────────────────────────────────────────────────
function IconInstagram() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}
function IconLinkedin() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}
function IconGithub() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  );
}
function IconWhatsapp() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
  );
}

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/itss.ruyaaa/",              Comp: IconInstagram },
  { label: "LinkedIn",  href: "https://linkedin.com/in/taiyaba-fatma-52b02a3a5",     Comp: IconLinkedin },
  { label: "GitHub",    href: "https://github.com/staiyaba3-bit",                    Comp: IconGithub },
  { label: "WhatsApp",  href: "https://wa.me/916389578317",                          Comp: IconWhatsapp },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handler = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleNav = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-white dark:bg-[#08030f] border-t border-gray-100 dark:border-[#261547]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <button
            onClick={scrollToTop}
            className="flex flex-col leading-none group cursor-pointer bg-transparent border-none"
          >
            <span className="dancing-script text-[1.6rem] font-bold text-gray-900 dark:text-[#ede9ff] group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              Taiyaba
            </span>
            <span className="text-[0.42rem] tracking-[0.32em] text-gray-400 dark:text-[#6b5f8c] uppercase font-semibold mt-[-3px]">
              STUDIO
            </span>
          </button>

          {/* Nav Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNav(link.href)}
                className="text-sm text-gray-500 dark:text-[#9d8fc4] hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer bg-transparent border-none"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Social + Scroll-to-top */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, href, Comp }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-gray-200 dark:border-[#261547] flex items-center justify-center text-gray-500 dark:text-[#9d8fc4] hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-all"
              >
                <Comp />
              </a>
            ))}

            {/* Scroll to top */}
            <motion.button
              animate={showTop ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25 }}
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-700 transition-colors ml-1 cursor-pointer shadow-md shadow-purple-200 dark:shadow-purple-900/50"
              aria-label="Scroll to top"
            >
              <ArrowUp size={15} />
            </motion.button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-7 pt-6 border-t border-gray-100 dark:border-[#261547] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400 dark:text-[#6b5f8c]">
            © 2024 Taiyaba Studio. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 dark:text-[#6b5f8c]">
            <a href="mailto:staiyaba3@gmail.com" className="hover:text-purple-500 dark:hover:text-purple-400 transition-colors">
              staiyaba3@gmail.com
            </a>
            {" · "}
            <a href="tel:+916389578317" className="hover:text-purple-500 dark:hover:text-purple-400 transition-colors">
              +91 63895 78317
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
