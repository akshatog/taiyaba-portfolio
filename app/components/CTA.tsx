"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MessageCircle, Mail, MapPin } from "lucide-react";

const contactItems = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 63895 78317",
    href: "https://wa.me/916389578317",
  },
  {
    icon: Mail,
    label: "Email",
    value: "staiyaba3@gmail.com",
    href: "mailto:staiyaba3@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: null,
  },
];

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-8 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#08030f]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl"
          style={{
            background:
              "linear-gradient(135deg, #1e0a3c 0%, #3b0764 45%, #5b21b6 100%)",
          }}
        >
          {/* ── Decorative elements ── */}
          <div
            className="absolute -top-16 -right-16 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(167,139,250,0.3), transparent 65%)" }}
          />
          <div
            className="absolute -bottom-12 -left-12 w-52 h-52 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.25), transparent 65%)" }}
          />
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <motion.span
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute top-8 left-8 text-purple-300 text-xl select-none opacity-40 pointer-events-none"
          >
            ✦
          </motion.span>

          {/* ── Content ── */}
          <div className="relative grid md:grid-cols-2 gap-8 p-8 sm:p-12 lg:p-14">

            {/* Left: Heading + CTA */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="flex flex-col justify-center"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-[1.2]">
                Ready to build something{" "}
                <span className="text-purple-300">amazing</span> together?
              </h2>
              <p className="text-purple-200/80 text-sm leading-relaxed mb-9 max-w-md">
                Let&apos;s create a website that helps your business stand out and
                grow online. Reach out — I&apos;d love to work with you!
              </p>
              <a
                href="https://wa.me/916389578317"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white text-purple-700 font-bold text-sm px-6 py-3 rounded-full w-fit hover:bg-purple-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl group cursor-pointer"
              >
                Let&apos;s Work Together
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            {/* Right: Contact info */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="flex flex-col justify-center gap-6"
            >
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                const inner = (
                  <>
                    <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors flex-shrink-0">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-[0.65rem] text-purple-300 uppercase font-semibold tracking-widest mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-white text-sm font-medium hover:text-purple-200 transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </>
                );

                return item.href ? (
                  <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                    {inner}
                  </a>
                ) : (
                  <div key={i} className="flex items-center gap-4 group">
                    {inner}
                  </div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
