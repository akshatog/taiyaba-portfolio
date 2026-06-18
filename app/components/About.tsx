"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Target, ClipboardList, Palette, Code2, Rocket } from "lucide-react";

const processSteps = [
  { icon: Target,        num: "01", title: "Discovery",   desc: "Understanding your goals, audience and requirements." },
  { icon: ClipboardList, num: "02", title: "Planning",    desc: "Research, strategy and wireframes for the perfect solution." },
  { icon: Palette,       num: "03", title: "Design",      desc: "Creating clean, modern and engaging designs." },
  { icon: Code2,         num: "04", title: "Development", desc: "Building the website with clean code and best practices." },
  { icon: Rocket,        num: "05", title: "Launch",      desc: "Testing, optimization and smooth deployment." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8"
             style={{ background: "var(--bg-white)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ─── Left: Photo ─── */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
              className="text-2xl font-bold flex items-center gap-1 mb-8" style={{ color: "var(--fg-900)" }}>
              About Me<span className="text-purple-400 text-3xl font-light ml-1">+</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.7, delay: 0.1 }}
              className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-xl"
              style={{ aspectRatio: "3/4", boxShadow: "0 20px 60px rgba(124,58,237,0.15)" }}>
              <Image src="/taiyaba_profile.png" alt="Taiyaba – Web Developer" fill
                sizes="(max-width: 640px) 90vw, 384px" className="object-cover object-top" />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="dancing-script absolute bottom-5 right-5 text-white text-4xl font-bold select-none"
                   style={{ textShadow: "1px 2px 6px rgba(0,0,0,0.4)" }}>Taiyaba</div>
            </motion.div>
          </div>

          {/* ─── Right: Bio + Process ─── */}
          <div className="flex flex-col gap-12">

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
              <h3 className="text-xl font-bold mb-4" style={{ color: "var(--fg-800)" }}>
                Hi, I&apos;m <span className="text-purple-600">Taiyaba.</span>
              </h3>
              <p className="text-[0.93rem] leading-relaxed mb-3" style={{ color: "var(--fg-500)" }}>
                I&apos;m a web developer and digital solutions builder who loves creating websites that are not only
                beautiful but also fast, responsive and built for results.
              </p>
              <p className="text-[0.93rem] leading-relaxed mb-7" style={{ color: "var(--fg-500)" }}>
                I work closely with clients to understand their goals and turn their ideas into digital experiences that make an impact.
              </p>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 bg-purple-600 text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-purple-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-500/30 group cursor-pointer">
                More About Me
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Process */}
            <div id="process">
              <motion.h2
                initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}
                className="text-2xl font-bold flex items-center gap-1 mb-8" style={{ color: "var(--fg-900)" }}>
                My Process<span className="text-purple-400 text-3xl font-light ml-1">+</span>
              </motion.h2>

              <div className="flex items-start gap-0 overflow-x-auto pb-2 no-scrollbar">
                {processSteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={i} className="flex items-start flex-shrink-0">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                        className="flex flex-col items-center text-center w-[82px]">
                        <div className="w-12 h-12 rounded-full border-2 border-dashed flex items-center justify-center mb-2 transition-colors cursor-default hover:bg-purple-50"
                             style={{ borderColor: "#c4b5fd" }}>
                          <Icon size={18} className="text-purple-500" />
                        </div>
                        <span className="text-[0.65rem] font-bold text-purple-600 mb-0.5">{step.num}</span>
                        <span className="text-[0.72rem] font-bold mb-1 leading-tight" style={{ color: "var(--fg-800)" }}>{step.title}</span>
                        <span className="text-[0.62rem] leading-snug" style={{ color: "var(--fg-400)" }}>{step.desc}</span>
                      </motion.div>
                      {i < processSteps.length - 1 && (
                        <motion.div
                          initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                          className="flex-shrink-0 h-px mt-6"
                          style={{ width: "16px", borderTop: "2px dashed #ddd6fe", transformOrigin: "left" }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
