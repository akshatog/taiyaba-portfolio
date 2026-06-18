"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

const techStack = [
  { name: "HTML5", bg: "#E34F26", color: "#fff", label: "H5" },
  { name: "CSS3",  bg: "#1572B6", color: "#fff", label: "CS" },
  { name: "JS",    bg: "#F7DF1E", color: "#000", label: "JS" },
  { name: "React", bg: "#61DAFB", color: "#000", label: "⚛" },
  { name: "WP",    bg: "#21759B", color: "#fff", label: "WP" },
];

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden pt-[70px]"
      style={{ background: "var(--hero-grad)" }}
    >
      {/* Dot pattern background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, var(--dot-col) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Decorative blobs */}
      <div
        className="absolute top-24 right-10 w-80 h-80 rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #c4b5fd, transparent 70%)" }}
      />
      <div
        className="absolute bottom-10 left-10 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #ddd6fe, transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ─── Left: Content ─── */}
          <div className="relative">
            {/* Sparkle decorations */}
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
              className="absolute -top-6 right-8 text-purple-400 text-2xl select-none pointer-events-none"
            >
              ✦
            </motion.span>
            <motion.span
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute top-32 -left-3 text-purple-300 text-sm select-none pointer-events-none"
            >
              ✦
            </motion.span>

            {/* Tag line */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-5"
            >
              <span className="w-[7px] h-[7px] rounded-full bg-purple-600" />
              <span className="text-xs font-semibold tracking-[0.14em] text-gray-500 dark:text-[#9d8fc4] uppercase">
                Web Developer &amp; Digital Solutions Builder
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-[3.1rem] font-extrabold leading-[1.13] text-gray-900 dark:text-[#ede9ff] mb-5 tracking-tight"
            >
              I build modern websites
              <br />
              that help{" "}
              <span className="text-purple-600 dark:text-purple-400 italic">brands</span> grow
              <br />
              <span className="text-purple-600 dark:text-purple-400 italic">online.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-500 dark:text-[#9d8fc4] text-[0.95rem] leading-relaxed mb-7 max-w-[420px]"
            >
              I create fast, responsive and conversion-focused websites that
              look beautiful and deliver real results.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <button
                onClick={() => scrollTo("#work")}
                className="flex items-center gap-2 border-2 border-gray-900 dark:border-[#ede9ff] text-gray-900 dark:text-[#ede9ff] text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gray-900 dark:hover:bg-[#ede9ff] hover:text-white dark:hover:text-[#08030f] transition-all duration-300 group cursor-pointer"
              >
                View My Work
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="flex items-center gap-2 border-2 border-gray-200 dark:border-[#261547] text-gray-700 dark:text-[#9d8fc4] text-sm font-semibold px-5 py-2.5 rounded-full hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 cursor-pointer"
              >
                Let&apos;s Talk
                <MessageCircle size={14} />
              </button>
            </motion.div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.45 }}
              className="flex items-center gap-2 mb-8"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 pulse-dot" />
              <span className="text-xs text-gray-500 dark:text-[#9d8fc4] font-medium">
                Available for freelance projects
              </span>
            </motion.div>

            {/* Tech Stack Icons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55 }}
              className="flex items-center gap-2"
            >
              {techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.08, type: "spring", stiffness: 200 }}
                  title={tech.name}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shadow-sm cursor-pointer hover:scale-110 hover:-translate-y-1 transition-all duration-200"
                  style={{ background: tech.bg, color: tech.color }}
                >
                  {tech.label}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ─── Right: Device Mockup ─── */}
          <motion.div
            initial={{ opacity: 0, x: 50, y: 10 }}
            animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            {/* Floating purple ball */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-1/3 w-12 h-12 rounded-full z-10 pointer-events-none"
              style={{
                background: "radial-gradient(circle at 35% 35%, #c4b5fd, #7c3aed)",
                boxShadow: "0 8px 24px rgba(124,58,237,0.35)",
              }}
            />

            {/* Decorative dot grid (top right) */}
            <div
              className="absolute -top-4 -right-4 w-28 h-28 opacity-40 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, #7c3aed 1.5px, transparent 1.5px)",
                backgroundSize: "12px 12px",
              }}
            />

            {/* Image */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[520px]"
            >
              <Image
                src="/hero_mockup.png"
                alt="Portfolio website shown on laptop and mobile"
                width={600}
                height={460}
                className="w-full h-auto drop-shadow-2xl rounded-xl"
                priority
              />
            </motion.div>

            {/* Decorative lavender leaf */}
            <div
              className="absolute -top-6 right-0 text-5xl opacity-50 select-none pointer-events-none"
              style={{ filter: "saturate(0.6) brightness(1.1)" }}
            >
              🌿
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
