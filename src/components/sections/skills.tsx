"use client";

import { motion, type Variants } from "framer-motion";
import { Laptop, Palette, Wrench, Lightbulb, Bot } from "lucide-react";

const categories = [
  {
    icon: <Laptop size={22} />,
    title: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    icon: <Palette size={22} />,
    title: "Styling",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "Responsive Design"],
  },
  {
    icon: <Wrench size={22} />,
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "ESLint"],
  },
  {
    icon: <Lightbulb size={22} />,
    title: "Concepts",
    skills: ["API Integration", "Redux State Management", "Performance Optimization", "Lazy Loading", "Code Splitting", "SEO Optimization", "Server Side Rendering"],
  },
  {
    icon: <Bot size={22} />,
    title: "AI Tools",
    skills: ["Antigravity", "ChatGPT", "Google Gemini", "GitHub Copilot", "Blackbox AI"],
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Skills() {
  return (
    <section id="skills" className="py-28" style={{ background: "var(--bg)" }}>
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
            What I work with
          </p>
          <h2 className="section-title" style={{ color: "var(--fg)" }}>
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-14 h-1 rounded-full mt-4" style={{ background: "linear-gradient(90deg,var(--accent1),var(--accent2))" }} />
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {categories.map(({ icon, title, skills }) => (
            <motion.div
              key={title}
              variants={item}
              className="glass rounded-2xl p-6 card-glow accent-border flex flex-col gap-5"
            >
              {/* Icon bubble */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(124,58,237,0.12)", color: "var(--accent1)" }}
              >
                {icon}
              </div>

              <h3 className="text-lg font-bold" style={{ color: "var(--fg)" }}>
                {title}
              </h3>

              <ul className="space-y-2.5 flex-grow">
                {skills.map(s => (
                  <li key={s} className="flex items-center gap-2 text-sm" style={{ color: "var(--fg-muted)" }}>
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: "var(--accent1)" }}
                    />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
