"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Package, GraduationCap, Smartphone, Zap } from "lucide-react";

const stats = [
  { icon: Package,       value: "20+",  label: "Projects",    sub: "Completed" },
  { icon: GraduationCap, value: "3+",   label: "Years of",    sub: "Learning & Building" },
  { icon: Smartphone,    value: "100%", label: "Responsive",  sub: "Design" },
  { icon: Zap,           value: "Fast", label: "Performance", sub: "Optimized" },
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
          className="rounded-2xl shadow-xl px-6 py-7"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--bd-100)",
            boxShadow: "0 20px 60px rgba(124,58,237,0.08)",
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="flex items-center gap-4 md:px-6 first:pl-0 last:pr-0"
                  style={i > 0 ? { borderLeft: "1px solid var(--bd-100)" } : undefined}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                       style={{ background: "var(--icon-bg)" }}>
                    <Icon size={20} className="text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold leading-none mb-0.5"
                         style={{ color: "var(--fg-900)" }}>
                      {stat.value}
                    </div>
                    <div className="text-xs leading-snug" style={{ color: "var(--fg-500)" }}>
                      {stat.label}<br />{stat.sub}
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
