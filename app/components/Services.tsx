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
    <section
      id="services"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#fafafa] dark:bg-[#0e0620]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-2xl font-bold text-gray-900 dark:text-[#ede9ff] flex items-center gap-1 mb-10"
        >
          What I Can Do For You
          <span className="text-purple-400 text-3xl font-light ml-1">+</span>
        </motion.h2>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white dark:bg-[#140b26] rounded-2xl p-5 border border-gray-100 dark:border-[#261547] hover:border-purple-200 dark:hover:border-purple-700 hover:shadow-lg hover:shadow-purple-50/60 dark:hover:shadow-purple-900/30 transition-all duration-300 group cursor-default"
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-purple-600"
                  style={{ background: "var(--icon-bg)" }}
                >
                  <Icon
                    size={20}
                    className="text-purple-600 dark:text-purple-400 group-hover:text-white transition-colors duration-300"
                  />
                </div>

                <h3 className="text-[0.8rem] font-bold text-gray-900 dark:text-[#ede9ff] mb-2 leading-tight">
                  {service.title}
                </h3>
                <p className="text-[0.72rem] text-gray-500 dark:text-[#9d8fc4] leading-relaxed">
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
