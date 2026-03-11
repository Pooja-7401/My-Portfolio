"use client";

import { motion, type Variants } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  live?: string;
  github?: string;
  gradient: string;   // used for the card accent top border
}

const projects: Project[] = [
  {
    title: "CRM Platform Enhancement",
    description:
      "Developed and maintained a robust CRM for TAZ Logistics — featuring reusable UI components, REST API integrations, dynamic dashboards, and optimized rendering via lazy loading.",
    tags: ["React.js", "Next.js", "Tailwind CSS", "TypeScript"],
    live: undefined,
    github: undefined,
    gradient: "from-orange-500 to-pink-500",
  },
  {
    title: "K3 Athleisure",
    description:
      "Built a responsive landing page using Next.js and Tailwind CSS. Features a hero carousel, interactive race category cards, a FAQ section, and a popup form for user information capture.",
    tags: ["Next.js", "Tailwind CSS", "JavaScript"],
    live: undefined,
    github: undefined,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Blogging Website",
    description:
      "Developed a fully functional blogging platform where users can create, read, and delete blog posts. Features a responsive interface and efficient Redux state management for smooth interactions.",
    tags: ["React", "Redux Toolkit", "Tailwind CSS", "JavaScript"],
    live: undefined,
    github: undefined,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Google Keep Clone",
    description:
      "Note-taking app inspired by Google Keep. Users can create, edit, delete, and categorize notes. Built with Redux Toolkit for state management and reusable UI components for better scalability.",
    tags: ["React", "Redux Toolkit", "Tailwind CSS", "JavaScript"],
    live: undefined,
    github: undefined,
    gradient: "from-emerald-500 to-teal-500",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Projects() {
  return (
    <section id="projects" className="py-28" style={{ background: "var(--bg)" }}>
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
            What I've built
          </p>
          <h2 className="section-title" style={{ color: "var(--fg)" }}>
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-14 h-1 rounded-full mt-4" style={{ background: "linear-gradient(90deg,var(--accent1),var(--accent2))" }} />
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-7"
        >
          {projects.map(({ title, description, tags, live, github, gradient }) => (
            <motion.article
              key={title}
              variants={item}
              className="group relative glass rounded-2xl overflow-hidden card-glow flex flex-col"
            >
              {/* Gradient accent top bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${gradient}`} />

              <div className="flex flex-col flex-grow p-7 gap-5">
                {/* Title + links */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold group-hover:text-gradient transition-all" style={{ color: "var(--fg)" }}>
                    {title}
                  </h3>
                  <div className="flex items-center gap-3 text-[var(--fg-muted)] shrink-0">
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--accent1)] transition-colors"
                        aria-label={`${title} GitHub`}
                      >
                        <Github size={19} />
                      </a>
                    )}
                    {live && (
                      <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--accent1)] transition-colors"
                        aria-label={`${title} live demo`}
                      >
                        <ExternalLink size={19} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed flex-grow" style={{ color: "var(--fg-muted)" }}>
                  {description}
                </p>

                {/* Buttons */}
                {(live || github) && (
                  <div className="flex gap-3 pt-1">
                    {live && (
                      <a href={live} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs py-2 px-4">
                        Live Demo <ExternalLink size={13} />
                      </a>
                    )}
                    {github && (
                      <a href={github} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs py-2 px-4">
                        <Github size={13} /> GitHub
                      </a>
                    )}
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 border-t pt-5" style={{ borderColor: "var(--border)" }}>
                  {tags.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
