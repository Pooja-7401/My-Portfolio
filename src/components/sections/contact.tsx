"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";

// ---------------------------------------------------------------------------
// IMPORTANT: Replace the value below with your Web3Forms access key.
// Get a free key at https://web3forms.com  (enter kanse.pd@gmail.com)
// Then replace YOUR_WEB3FORMS_ACCESS_KEY with the key they email you.
// ---------------------------------------------------------------------------
const WEB3FORMS_KEY = "82660dec-4e70-4748-9aaf-daa8952f3469";

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const fd = new FormData(e.currentTarget);

    const payload = {
      access_key: WEB3FORMS_KEY,
      name: fd.get("name") as string,
      email: fd.get("email") as string,
      subject: `[Portfolio] ${fd.get("subject") as string}`,
      message: fd.get("message") as string,
      from_name: "Portfolio Contact Form",
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setErrorMsg(data.message || "Failed to send. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error — please try again.");
      setStatus("error");
    }
  };

  const inputCls =
    "w-full rounded-xl px-4 py-3 text-sm outline-none transition-all border " +
    "text-[var(--fg)] placeholder:text-[var(--fg-muted)] " +
    "focus:ring-2 focus:ring-[rgba(124,58,237,0.3)] focus:border-[var(--accent1)]";

  const contacts = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: "kanse.pd@gmail.com",
      href: "mailto:kanse.pd@gmail.com",
    },
    {
      icon: <Linkedin size={20} />,
      label: "LinkedIn",
      value: "linkedin.com/in/pooja-kanse-2b3a701a5",
      href: "https://linkedin.com/in/pooja-kanse-2b3a701a5",
    },
  ];

  return (
    <section id="contact" className="py-28" style={{ background: "var(--bg-alt)" }}>
      <div className="section-wrap">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--accent1)" }}>
            Let&apos;s talk
          </p>
          <h2 className="section-title" style={{ color: "var(--fg)" }}>
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div
            className="w-14 h-1 rounded-full mt-4 mx-auto"
            style={{ background: "linear-gradient(90deg,var(--accent1),var(--accent2))" }}
          />
          <p className="mt-6 text-base max-w-xl mx-auto" style={{ color: "var(--fg-muted)" }}>
            Have a project in mind or want to work together? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2 flex flex-col gap-5 justify-center"
          >
            {contacts.map(({ icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-2xl p-6 flex items-center gap-4 card-glow accent-border group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(124,58,237,0.12)", color: "var(--accent1)" }}
                >
                  {icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                    {label}
                  </p>
                  <p
                    className="text-sm mt-0.5 font-medium truncate group-hover:text-[var(--accent1)] transition-colors"
                    style={{ color: "var(--fg)" }}
                  >
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-3"
          >
            {status === "success" ? (
              <div className="glass rounded-2xl p-10 flex flex-col items-center gap-4 text-center">
                <CheckCircle size={48} style={{ color: "var(--accent1)" }} />
                <h3 className="text-xl font-bold" style={{ color: "var(--fg)" }}>
                  Message sent! 🎉
                </h3>
                <p style={{ color: "var(--fg-muted)" }}>
                  Thanks for reaching out. I&apos;ll reply to your email soon!
                </p>
                <button onClick={() => setStatus("idle")} className="btn-outline mt-2">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                      Name *
                    </label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="Your name"
                      className={inputCls}
                      style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                      Email *
                    </label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="you@example.com"
                      className={inputCls}
                      style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                    Subject *
                  </label>
                  <input
                    id="subject" name="subject" type="text" required
                    placeholder="What's this about?"
                    className={inputCls}
                    style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                    Message *
                  </label>
                  <textarea
                    id="message" name="message" required rows={5}
                    placeholder="Tell me about your project..."
                    className={inputCls + " resize-none"}
                    style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                  />
                </div>

                {status === "error" && (
                  <div
                    className="flex items-center gap-2 text-sm p-3 rounded-xl"
                    style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}
                  >
                    <AlertCircle size={16} />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary justify-center"
                  style={{ opacity: status === "sending" ? 0.7 : 1 }}
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                  <Send size={16} className={status === "sending" ? "animate-pulse" : ""} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
