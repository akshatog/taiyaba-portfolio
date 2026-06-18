"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, FileText, ShoppingBag, User, RefreshCw, Pen } from "lucide-react";

const services = [
  { icon: Code2,       title: "Website Development",    description: "Custom websites built with clean code and modern technologies." },
  { icon: FileText,    title: "Landing Pages",           description: "High-converting landing pages that turn visitors into customers." },
  { icon: ShoppingBag, title: "E-commerce Development", description: "Online stores with secure payments and smooth shopping experiences." },
  { icon: User,        title: "Portfolio Websites",      description: "Stunning portfolios for creatives, professionals and freelancers." },
  { icon: RefreshCw,   title: "Website Redesign",        description: "Modern and fresh redesigns that improve performance and user experience." },
  { icon: Pen,         title: "UI/UX Design",            description: "Beautiful interfaces and user-friendly designs that engage users." },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8"
             style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="text-2xl font-bold flex items-center gap-1 mb-10" style={{ color: "var(--fg-900)" }}>
          What I Can Do For You
          <span className="text-purple-400 text-3xl font-light ml-1">+</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl p-5 border hover:border-purple-300 hover:shadow-lg hover:shadow-purple-100/60 transition-all duration-300 group cursor-default"
                style={{ background: "var(--bg-card)", borderColor: "var(--bd-100)" }}
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-purple-600"
                     style={{ background: "var(--icon-bg)" }}>
                  <Icon size={20} className="text-purple-600 group-hover:text-white transition-colors duration-300" />
                </div>

                <h3 className="text-[0.8rem] font-bold mb-2 leading-tight" style={{ color: "var(--fg-900)" }}>
                  {service.title}
                </h3>
                <p className="text-[0.72rem] leading-relaxed" style={{ color: "var(--fg-500)" }}>
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
