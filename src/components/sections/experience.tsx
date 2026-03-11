"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const bullets = [
  "Developed responsive frontend interfaces for a CRM platform used by TAZ Logistics.",
  "Built scalable React and Next.js components with Redux state management.",
  "Integrated REST APIs with proper error handling and data management.",
  "Implemented UI features like search filters and dynamic dashboards.",
  "Optimized application performance using lazy loading and code splitting.",
];

export function Experience() {
  return (
    <section id="experience" className="py-28" style={{ background: "var(--bg-alt)" }}>
      <div className="section-wrap">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--accent1)" }}>
            My journey
          </p>
          <h2 className="section-title" style={{ color: "var(--fg)" }}>
            <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-14 h-1 rounded-full mt-4" style={{ background: "linear-gradient(90deg,var(--accent1),var(--accent2))" }} />
        </motion.div>

        {/* Timeline entry */}
        <div className="relative pl-8 border-l-2" style={{ borderColor: "var(--border)" }}>
          {/* Dot */}
          <div
            className="absolute -left-[11px] top-1 w-5 h-5 rounded-full border-2 bg-[var(--bg-alt)]"
            style={{ borderColor: "var(--accent1)" }}
          />

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="glass rounded-2xl p-8 card-glow"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-8">
              <div className="flex items-start gap-4">
                <div
                  className="mt-1 w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(124,58,237,0.12)", color: "var(--accent1)" }}
                >
                  <Briefcase size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold" style={{ color: "var(--fg)" }}>
                    Frontend Developer
                  </h3>
                  <p className="text-sm font-medium mt-0.5" style={{ color: "var(--accent1)" }}>
                    Probity Software IT Consulting Services
                  </p>
                </div>
              </div>
              <span
                className="self-start sm:shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full glass"
                style={{ color: "var(--fg-muted)" }}
              >
                Nov 2024 – Present
              </span>
            </div>

            {/* Bullets */}
            <ul className="space-y-3">
              {bullets.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-start gap-3 text-sm leading-relaxed"
                  style={{ color: "var(--fg-muted)" }}
                >
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: "var(--accent1)" }}
                  />
                  {b}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
