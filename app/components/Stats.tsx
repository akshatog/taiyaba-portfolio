"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Package, GraduationCap, Smartphone, Zap } from "lucide-react";

const stats = [
  { icon: Package,      value: "20+",  label: "Projects",     sub: "Completed" },
  { icon: GraduationCap, value: "3+",  label: "Years of",     sub: "Learning & Building" },
  { icon: Smartphone,   value: "100%", label: "Responsive",   sub: "Design" },
  { icon: Zap,          value: "Fast", label: "Performance",  sub: "Optimized" },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative z-10 -mt-10 pb-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="bg-white dark:bg-[#140b26] rounded-2xl shadow-xl shadow-purple-50/60 dark:shadow-purple-900/30 border border-gray-100/80 dark:border-[#261547] px-6 py-7"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-gray-100 dark:divide-[#261547]">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="flex items-center gap-4 md:px-6 first:pl-0 last:pr-0"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "var(--icon-bg)" }}
                  >
                    <Icon size={20} className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-gray-900 dark:text-[#ede9ff] leading-none mb-0.5">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-[#9d8fc4] leading-snug">
                      {stat.label}
                      <br />
                      {stat.sub}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
