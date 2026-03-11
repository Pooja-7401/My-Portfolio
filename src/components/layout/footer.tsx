"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com", icon: <Github size={20} /> },
  { label: "LinkedIn", href: "https://linkedin.com/in/pooja-kanse-2b3a701a5", icon: <Linkedin size={20} /> },
  { label: "Email", href: "mailto:kanse.pd@gmail.com", icon: <Mail size={20} /> },
];

export function Footer() {
  return (
    <footer className="border-t py-10" style={{ background: "var(--bg-alt)" }}>
      <div className="section-wrap flex flex-col items-center gap-6">
        <div className="flex gap-5">
          {socials.map(({ label, href, icon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              aria-label={label}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-[var(--fg-muted)] hover:text-[var(--accent1)] transition-colors"
            >
              {icon}
            </Link>
          ))}
        </div>

        {/* <p className="text-sm text-[var(--fg-muted)]">
          Designed &amp; built by{" "}
          <span className="text-gradient font-semibold">Pooja Devrao Kanse</span>
          {" "}· {new Date().getFullYear()}
        </p> */}

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-xs text-[var(--fg-muted)] hover:text-[var(--accent1)] transition-colors"
        >
          ↑ Back to top
        </button>
      </div>
    </footer>
  );
}
