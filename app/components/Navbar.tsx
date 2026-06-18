"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Process", href: "#process" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [isDark, setIsDark]       = useState(false);

  /* ── Initialise dark mode from localStorage / system pref ── */
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = saved === "dark" || (!saved && prefersDark);
    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  /* ── Scroll detection ── */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  /* ── Toggle dark mode ── */
  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleNavClick = (name: string, href: string) => {
    setActiveLink(name);
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 dark:bg-[#08030f]/95 backdrop-blur-xl shadow-sm border-b border-gray-100 dark:border-[#261547]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[70px]">

            {/* Logo */}
            <a
              href="#home"
              className="flex flex-col leading-none group cursor-pointer"
              onClick={() => setActiveLink("Home")}
            >
              <span className="dancing-script text-[1.65rem] font-bold text-gray-900 dark:text-[#ede9ff] group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                Taiyaba
              </span>
              <span className="text-[0.42rem] tracking-[0.32em] text-gray-400 dark:text-[#6b5f8c] uppercase font-semibold mt-[-3px]">
                STUDIO
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  className={`text-sm font-medium transition-all duration-200 relative group cursor-pointer bg-transparent border-none p-0 ${
                    activeLink === link.name
                      ? "text-purple-600 dark:text-purple-400"
                      : "text-gray-600 dark:text-[#9d8fc4] hover:text-gray-900 dark:hover:text-[#ede9ff]"
                  }`}
                  onClick={() => handleNavClick(link.name, link.href)}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-purple-600 dark:bg-purple-400 transition-all duration-300 ${
                      activeLink === link.name ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </button>
              ))}
            </nav>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => handleNavClick("Contact", "#contact")}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-500/30 group cursor-pointer"
              >
                Let&apos;s Work Together
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Dark mode toggle */}
              <button
                onClick={toggleDark}
                className="w-10 h-10 rounded-full border border-gray-200 dark:border-[#261547] flex items-center justify-center text-gray-500 dark:text-[#9d8fc4] hover:bg-purple-50 dark:hover:bg-purple-900/30 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-700 transition-all cursor-pointer"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>

            {/* Mobile Hamburger */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={toggleDark}
                className="w-9 h-9 rounded-full border border-gray-200 dark:border-[#261547] flex items-center justify-center text-gray-500 dark:text-[#9d8fc4] hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-all cursor-pointer"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-[#1a0f30] transition-colors cursor-pointer text-gray-700 dark:text-[#ede9ff]"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[70px] z-40 bg-white/98 dark:bg-[#08030f]/98 backdrop-blur-xl border-b border-gray-100 dark:border-[#261547] shadow-xl dark:shadow-purple-900/20 lg:hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`text-left text-base font-medium transition-colors bg-transparent border-none cursor-pointer ${
                    activeLink === link.name
                      ? "text-purple-600 dark:text-purple-400"
                      : "text-gray-700 dark:text-[#9d8fc4] hover:text-purple-600 dark:hover:text-purple-400"
                  }`}
                  onClick={() => handleNavClick(link.name, link.href)}
                >
                  {link.name}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38 }}
                onClick={() => handleNavClick("Contact", "#contact")}
                className="flex items-center gap-2 bg-purple-600 text-white font-semibold text-sm px-6 py-3 rounded-full w-fit mt-2 cursor-pointer hover:bg-purple-700 transition-colors"
              >
                Let&apos;s Work Together <ArrowRight size={14} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
