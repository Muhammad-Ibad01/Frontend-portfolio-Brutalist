"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { projects, projectLiveLabel } from "@/lib/projects";

export default function Projects() {
  return (
    <section id="work" className="relative z-10 border-t border-white/10 px-5 py-24 md:px-8">
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay bg-grid-size opacity-30" />

      <div className="relative mx-auto max-w-6xl min-w-0">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="font-display text-4xl uppercase tracking-[0.12em] text-white md:text-5xl"
        >
          SELECTED WORK
        </motion.h2>
        <p className="mt-4 max-w-2xl font-mono text-sm text-muted md:text-[15px]">
          {projects.length} production sites — corporate, e-commerce, financial, education,
          healthcare, and B2B platforms. Each card opens the live URL in a new tab.
        </p>
        <div className="mt-4 h-1 w-24 bg-accent" />

        <div className="mt-6 max-w-4xl font-mono text-[10px] uppercase leading-relaxed tracking-[1.5px] text-muted md:text-[11px] md:tracking-[2px]">
          <span className="block text-white/50">Live domains</span>
          <span className="mt-2 flex flex-wrap gap-x-2 gap-y-1">
            {projects.map((p, i) => (
              <span key={p.url} className="inline-flex items-center gap-2">
                {i > 0 ? <span className="text-white/20">·</span> : null}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline decoration-accent/40 underline-offset-[3px] transition-colors hover:text-white"
                  data-cursor-hover
                >
                  {projectLiveLabel(p.url)}
                </a>
              </span>
            ))}
          </span>
        </div>

        <div className="mt-14 -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-visible overscroll-x-contain px-5 pb-8 pt-2 [touch-action:pan-x] md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 md:pt-0 md:[touch-action:auto] xl:grid-cols-3">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="w-[min(420px,calc(100vw-2.5rem))] shrink-0 snap-center md:w-auto md:min-w-0"
            >
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
