"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home",         href: "#home" },
  { name: "About",        href: "#about" },
  { name: "Services",     href: "#services" },
  { name: "Work",         href: "#work" },
  { name: "Process",      href: "#process" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact",      href: "#contact" },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [activeLink,  setActiveLink]  = useState("Home");
  const [isDark,      setIsDark]      = useState(false);

  /* ── Init dark mode from localStorage / system pref ── */
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const sys   = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark  = saved === "dark" || (!saved && sys);
    if (dark) { document.documentElement.classList.add("dark"); setIsDark(true); }
  }, []);

  /* ── Scroll detection ── */
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  /* ── Toggle ── */
  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-xl shadow-sm" : ""}`}
        style={scrolled ? {
          background: "var(--bg-nav)",
          borderBottom: "1px solid var(--bd-100)",
        } : { background: "transparent" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[70px]">

            {/* Logo */}
            <a href="#home" className="flex flex-col leading-none group cursor-pointer"
               onClick={() => setActiveLink("Home")}>
              <span className="dancing-script text-[1.65rem] font-bold group-hover:text-purple-600 transition-colors duration-200"
                    style={{ color: "var(--fg-900)" }}>
                Taiyaba
              </span>
              <span className="text-[0.42rem] tracking-[0.32em] uppercase font-semibold mt-[-3px]"
                    style={{ color: "var(--fg-400)" }}>
                STUDIO
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  className="text-sm font-medium transition-all duration-200 relative group cursor-pointer bg-transparent border-none p-0"
                  style={{ color: activeLink === link.name ? "#7c3aed" : "var(--fg-600)" }}
                  onMouseEnter={e => { if (activeLink !== link.name) (e.currentTarget as HTMLElement).style.color = "var(--fg-900)"; }}
                  onMouseLeave={e => { if (activeLink !== link.name) (e.currentTarget as HTMLElement).style.color = "var(--fg-600)"; }}
                  onClick={() => handleNavClick(link.name, link.href)}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-purple-600 transition-all duration-300 ${activeLink === link.name ? "w-full" : "w-0 group-hover:w-full"}`} />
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

              <button
                onClick={toggleDark}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer hover:text-purple-600"
                style={{
                  border: "1px solid var(--bd-200)",
                  color: "var(--fg-500)",
                  background: "transparent",
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "var(--hover-bg)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>

            {/* Mobile controls */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={toggleDark}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer"
                style={{ border: "1px solid var(--bd-200)", color: "var(--fg-500)" }}
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button
                className="w-10 h-10 flex items-center justify-center rounded-xl transition-colors cursor-pointer"
                style={{ color: "var(--fg-700)" }}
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
            className="fixed inset-x-0 top-[70px] z-40 backdrop-blur-xl shadow-xl lg:hidden"
            style={{
              background: "var(--bg-nav)",
              borderBottom: "1px solid var(--bd-100)",
            }}
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-left text-base font-medium transition-colors bg-transparent border-none cursor-pointer"
                  style={{ color: activeLink === link.name ? "#7c3aed" : "var(--fg-700)" }}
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
