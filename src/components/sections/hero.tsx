"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
    >
      {/* ── Animated aurora mesh background ──────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep mesh gradient base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(124,58,237,0.22) 0%, transparent 60%)," +
              "radial-gradient(ellipse 60% 50% at 80% 100%, rgba(37,99,235,0.18) 0%, transparent 55%)," +
              "radial-gradient(ellipse 50% 40% at 10% 80%, rgba(167,139,250,0.12) 0%, transparent 50%)," +
              "var(--bg)",
          }}
        />

        {/* Floating orbs */}
        <div
          className="absolute top-[15%] left-[12%] w-72 h-72 rounded-full blur-[100px] opacity-20 animate-pulse"
          style={{ background: "var(--accent1)", animationDuration: "6s" }}
        />
        <div
          className="absolute bottom-[10%] right-[8%] w-80 h-80 rounded-full blur-[110px] opacity-15 animate-pulse"
          style={{ background: "var(--accent2)", animationDuration: "8s", animationDelay: "2s" }}
        />
        <div
          className="absolute top-[55%] left-[60%] w-56 h-56 rounded-full blur-[90px] opacity-10 animate-pulse"
          style={{ background: "var(--accent1)", animationDuration: "10s", animationDelay: "4s" }}
        />

        {/* Subtle dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, var(--fg) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            opacity: 0.025,
          }}
        />

        {/* Bottom fade to next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{ background: "linear-gradient(to bottom, transparent, var(--bg))" }}
        />
      </div>

      {/* ── Content ───────────────────────────────────────────── */}
      <div className="section-wrap relative z-10 flex flex-col items-center text-center">

        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-10"
          style={{ color: "var(--accent1)" }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "var(--accent1)" }}
          />
          <Sparkles size={13} />
          Available for exciting opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight mb-4 leading-[1.05]"
          style={{ color: "var(--fg)" }}
        >
          Pooja Devrao
          <br />
          <span className="text-gradient">Kanse</span>
        </motion.h1>

        {/* Role chip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-8"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(37,99,235,0.15))",
            border: "1px solid rgba(124,58,237,0.3)",
            color: "var(--fg)",
          }}
        >
          Frontend Developer
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="text-base md:text-lg max-w-2xl leading-relaxed mb-12"
          style={{ color: "var(--fg-muted)" }}
        >
          Building scalable, responsive, and high-performance web experiences
          using <strong style={{ color: "var(--fg)" }}>React</strong> and{" "}
          <strong style={{ color: "var(--fg)" }}>Next.js</strong>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.48 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="#projects" className="btn-primary">
            View Projects <ArrowRight size={16} />
          </Link>
          <a href="/resume.pdf" target="_blank" className="btn-outline">
            <Download size={16} /> Download Resume
          </a>
          <Link href="#contact" className="btn-outline">
            <Mail size={16} /> Contact Me
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="mt-24 flex flex-col items-center gap-2"
        >
          <div
            className="w-px h-12 rounded-full"
            style={{ background: "linear-gradient(to bottom, var(--accent1), transparent)" }}
          />
          <span
            className="text-[10px] uppercase tracking-[0.25em] font-semibold"
            style={{ color: "var(--fg-muted)" }}
          >
            Scroll
          </span>
        </motion.div>
      </div>
    </section>
  );
}
