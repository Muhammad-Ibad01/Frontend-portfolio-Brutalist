"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import { projectLiveLabel } from "@/lib/projects";

type Props = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className="group flex h-full min-w-0 flex-col border-t-2 border-accent bg-[#050505] shadow-none transition-shadow duration-300 hover:shadow-card-glow md:overflow-visible"
    >
      <div
        className="relative w-full overflow-hidden bg-[#111]"
        style={{ aspectRatio: "8 / 5" }}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) min(90vw, 420px), (max-width: 1280px) 45vw, 33vw"
          className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          unoptimized
          {...(index < 2 ? { priority: true } : { loading: "lazy" as const })}
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <div>
          <h3 className="break-words font-display text-2xl uppercase tracking-[0.1em] text-white md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 max-h-[11rem] overflow-y-auto font-mono text-[13px] normal-case leading-relaxed tracking-normal text-white/70 md:max-h-[14rem] md:text-sm">
            {project.description}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="border border-white/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[2px] text-white/75"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-3 border-t border-white/10 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[3px] text-muted">
            Live project
          </p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-mono text-sm text-white underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            data-cursor-hover
          >
            {projectLiveLabel(project.url)}
          </a>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 bg-accent px-4 py-3 font-mono text-[11px] uppercase tracking-[3px] text-[#0a0a0a] transition-opacity hover:opacity-90"
            data-cursor-hover
          >
            Open live site <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
