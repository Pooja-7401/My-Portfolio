"use client";

import { motion } from "framer-motion";
import { Code2, Globe, Layers, Database, Box } from "lucide-react";

const skillTags = [
  { label: "React.js",     icon: <Code2   size={13} /> },
  { label: "Next.js",      icon: <Globe   size={13} /> },
  { label: "TypeScript",   icon: <Layers  size={13} /> },
  { label: "Tailwind CSS", icon: <Box     size={13} /> },
  { label: "Redux",        icon: <Database size={13} /> },
];

export function About() {
  return (
    <section id="about" className="py-28" style={{ background: "var(--bg-alt)" }}>
      <div className="section-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left – heading + stat card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--accent1)" }}>
              Who I am
            </p>
            <h2 className="section-title" style={{ color: "var(--fg)" }}>
              About <span className="text-gradient">Me</span>
            </h2>

            {/* Accent line */}
            <div
              className="w-14 h-1 rounded-full mb-10"
              style={{ background: "linear-gradient(90deg,var(--accent1),var(--accent2))" }}
            />

            {/* Stats */}
            <div className="flex gap-5 flex-wrap">
              <div className="glass rounded-2xl p-6 flex-1 min-w-[120px]">
                <p className="text-4xl font-extrabold" style={{ color: "var(--accent1)" }}>1+</p>
                <p className="text-sm mt-1" style={{ color: "var(--fg-muted)" }}>Years experience</p>
              </div>
              <div className="glass rounded-2xl p-6 flex-1 min-w-[120px]">
                <p className="text-4xl font-extrabold" style={{ color: "var(--accent2)" }}>4+</p>
                <p className="text-sm mt-1" style={{ color: "var(--fg-muted)" }}>Projects shipped</p>
              </div>
            </div>
          </motion.div>

          {/* Right – text + tagged skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              I&apos;m a <span style={{ color: "var(--fg)", fontWeight: 600 }}>Frontend Developer</span> specializing in{" "}
              <span style={{ color: "var(--accent1)", fontWeight: 600 }}>React.js</span> and{" "}
              <span style={{ color: "var(--accent2)", fontWeight: 600 }}>Next.js</span>, with
              hands-on experience building responsive, scalable web applications and CRM platforms.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              Passionate about creating intuitive user interfaces, optimizing frontend performance,
              and shipping products that deliver exceptional user experiences — from architecture
              to pixel-perfect implementation.
            </p>

            {/* Skills with icons */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--fg-muted)" }}>
                Core Technologies
              </p>
              <div className="flex flex-wrap gap-2.5">
                {skillTags.map(({ label, icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      color: "var(--accent1)",
                      border: "1px solid rgba(124,58,237,0.2)",
                    }}
                  >
                    {icon}
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
