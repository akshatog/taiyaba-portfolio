"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Quote } from "lucide-react";

const testimonials = [
  {
    text: "Taiyaba understood exactly what I needed and delivered a website that exceeded my expectations. Highly professional and easy to work with!",
    name: "Sarah J.", role: "Cafe Owner", initial: "S", color: "#7c3aed",
  },
  {
    text: "Very responsive, creative and technically strong. She brought our vision to life perfectly. The website looks incredible!",
    name: "Moira L.", role: "Fitness Coach", initial: "M", color: "#8b5cf6",
  },
  {
    text: "Amazing work! The website is fast, modern and exactly what our brand needed. Delivered on time and beyond expectations.",
    name: "Anika R.", role: "Business Owner", initial: "A", color: "#6d28d9",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8"
             style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
            className="text-2xl font-bold flex items-center gap-1" style={{ color: "var(--fg-900)" }}>
            What Clients Say<span className="text-purple-400 text-3xl font-light ml-1">+</span>
          </motion.h2>
          <motion.a href="#"
            initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
            className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 font-semibold transition-colors group">
            View All Testimonials
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </motion.a>
        </div>

        {/* ── Desktop: 3 cards ── */}
        <div className="hidden md:grid grid-cols-3 gap-6 relative">
          {/* Left arrow */}
          <motion.button initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            onClick={prev}
            className="absolute -left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center hover:text-purple-600 hover:border-purple-300 transition-all shadow-sm cursor-pointer"
            style={{ border: "1px solid var(--bd-200)", color: "var(--fg-500)", background: "var(--bg-card)" }}>
            <ChevronLeft size={18} />
          </motion.button>

          {testimonials.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.12 }}
              className="rounded-2xl p-6 border transition-all duration-300"
              style={{
                background: "var(--bg-card)",
                borderColor: i === current ? "#c4b5fd" : "var(--bd-100)",
                boxShadow: i === current ? "0 8px 32px rgba(124,58,237,0.12)" : "0 2px 8px rgba(0,0,0,0.04)",
              }}>
              <Quote size={26} className="text-purple-200 mb-4" />
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--fg-500)" }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                     style={{ background: `linear-gradient(135deg, ${t.color}, #a78bfa)` }}>
                  {t.initial}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--fg-900)" }}>&mdash; {t.name}</p>
                  <p className="text-xs" style={{ color: "var(--fg-400)" }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Right arrow */}
          <motion.button initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            onClick={next}
            className="absolute -right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-700 transition-colors shadow-md cursor-pointer">
            <ChevronRight size={18} />
          </motion.button>
        </div>

        {/* ── Mobile: Carousel ── */}
        <div className="md:hidden">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div key={current}
                initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
                className="p-6 border rounded-2xl"
                style={{ background: "var(--bg-card)", borderColor: "var(--bd-100)" }}>
                <Quote size={24} className="text-purple-200 mb-4" />
                <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--fg-500)" }}>
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                       style={{ background: `linear-gradient(135deg, ${testimonials[current].color}, #a78bfa)` }}>
                    {testimonials[current].initial}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--fg-900)" }}>&mdash; {testimonials[current].name}</p>
                    <p className="text-xs" style={{ color: "var(--fg-400)" }}>{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center items-center gap-4 mt-6">
            <button onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:text-purple-600 hover:border-purple-300 transition-all cursor-pointer"
              style={{ border: "1px solid var(--bd-200)", color: "var(--fg-500)", background: "var(--bg-card)" }}>
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${i === current ? "bg-purple-600 w-6" : "w-2 hover:bg-purple-300"}`}
                  style={i !== current ? { background: "var(--bd-200)" } : {}} />
              ))}
            </div>
            <button onClick={next}
              className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-700 transition-colors cursor-pointer">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
