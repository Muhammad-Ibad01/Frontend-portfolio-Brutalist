"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/experience";

export default function Experience() {
  return (
    <section className="relative z-10 border-t border-white/10 px-5 py-24 md:px-8">
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay bg-grid-size opacity-25" />

      <div className="relative mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="font-display text-4xl uppercase tracking-[0.12em] text-white md:text-5xl"
        >
          EXPERIENCE
        </motion.h2>
        <p className="mt-4 max-w-2xl font-mono text-sm text-muted md:text-[15px]">
          Timeline as a <span className="text-white/70">Frontend Developer</span> and{" "}
          <span className="text-white/70">Web Application Developer</span> delivering{" "}
          <span className="text-white/70">enterprise portal</span> and product UI work.
        </p>
        <div className="mt-4 h-1 w-24 bg-accent" />

        <div className="relative mt-16 pl-6 md:pl-10">
          <div className="absolute left-[3px] top-1 bottom-1 w-px bg-accent/70 md:left-[5px]" />

          <ol className="space-y-12">
            {experience.map((job, i) => (
              <motion.li
                key={job.company}
                initial={{ opacity: 0, x: -48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: i * 0.06 }}
                className="relative pl-8 md:pl-12"
              >
                <span
                  className="absolute left-[3px] top-2 h-3 w-3 -translate-x-1/2 bg-accent ring-4 ring-[#0a0a0a] md:left-[5px]"
                  aria-hidden
                />

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[3px] text-accent">
                    {job.period}
                  </p>
                  <h3 className="mt-2 font-display text-3xl uppercase tracking-[0.1em] text-white">
                    {job.company}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[3px] text-white/70 md:text-[13px]">
                    {job.role}
                  </p>
                  <p className="mt-4 max-w-2xl font-mono text-sm leading-relaxed text-muted md:text-[15px]">
                    {job.summary}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
