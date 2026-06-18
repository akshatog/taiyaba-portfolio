"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const projects = [
  { title: "Brew & Bean Café",   category: "Website Design & Development", image: "/project_brew_bean.png" },
  { title: "Apex Fitness Club",  category: "Website Design & Development", image: "/project_fitness.png" },
  { title: "EduCore Academy",    category: "Website Design & Development", image: "/project_education.png" },
  { title: "Creative Canvas",    category: "Artist Portfolio Website",      image: "/project_art.png" },
  { title: "Luxe & Co.",         category: "E-commerce Website",            image: "/project_luxury.png" },
];

export default function FeaturedWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="work" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 mt-6"
             style={{ background: "var(--bg-white)" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <motion.h2
            initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
            className="text-2xl font-bold flex items-center gap-1" style={{ color: "var(--fg-900)" }}>
            Featured Work
            <span className="text-purple-400 text-3xl font-light ml-1">+</span>
          </motion.h2>
          <motion.a
            href="https://github.com/staiyaba3-bit" target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
            className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 font-semibold transition-colors group">
            View All Projects
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {projects.map((project, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-xl overflow-hidden cursor-pointer" style={{ aspectRatio: "4/5" }}>
              <Image src={project.image} alt={project.title} fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-purple-300 text-[0.65rem] font-medium mb-0.5 uppercase tracking-wide">{project.category}</p>
                <h3 className="text-white text-sm font-bold mb-2 leading-tight">{project.title}</h3>
                <a href="#" className="flex items-center gap-1 text-purple-300 text-xs font-medium hover:text-white transition-colors">
                  View Project <ArrowRight size={11} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Below-card labels */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-3">
          {projects.map((project, i) => (
            <motion.div key={i}
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="px-0.5">
              <p className="text-[0.67rem] leading-tight" style={{ color: "var(--fg-400)" }}>{project.category}</p>
              <h3 className="text-sm font-semibold mt-0.5 mb-1 leading-tight" style={{ color: "var(--fg-800)" }}>{project.title}</h3>
              <a href="#"
                className="flex items-center gap-1 text-purple-600 text-[0.72rem] font-semibold hover:text-purple-700 transition-colors group">
                View Project{" "}
                <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
