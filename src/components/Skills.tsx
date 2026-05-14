"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const ticker = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "SCSS",
  "Bootstrap",
  "Laravel",
  "WordPress",
  "Umbraco",
  "SharePoint",
  "Figma",
  "REST API",
  "SEO",
  "Performance",
];

const skillBars: { label: string; value: number }[] = [
  { label: "React / Next.js", value: 96 },
  { label: "TypeScript", value: 88 },
  { label: "Tailwind / SCSS", value: 92 },
  { label: "REST API Integration", value: 90 },
  { label: "Performance & Core Web Vitals", value: 91 },
  { label: "CMS (WordPress / Umbraco)", value: 84 },
  { label: "Design Systems / Figma", value: 86 },
  { label: "Accessibility & SEO", value: 82 },
];

function SkillBar({ label, value, index }: { label: string; value: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const spring = useSpring(0, { stiffness: 90, damping: 22, mass: 0.6 });
  const width = useTransform(spring, (v) => `${v}%`);

  useEffect(() => {
    if (inView) spring.set(value);
  }, [inView, spring, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="space-y-2"
    >
      <div className="flex min-w-0 items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[3px] text-white/80">
        <span className="min-w-0 truncate">{label}</span>
        <span className="shrink-0 text-muted">{value}%</span>
      </div>
      <div className="h-2 w-full bg-white/10">
        <motion.div
          className="h-full bg-accent"
          style={{ width }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section className="relative z-10 border-t border-white/10 py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay bg-grid-size opacity-25" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="font-display text-4xl uppercase tracking-[0.12em] text-white md:text-5xl"
        >
          SKILLS
        </motion.h2>
        <div className="mt-4 h-1 w-24 bg-accent" />
      </div>

      <div className="relative mt-12 overflow-hidden border-y border-white/10 bg-[#050505] py-4">
        <div className="marquee-track flex gap-10">
          {[0, 1].map((cycle) => (
            <div
              key={cycle}
              className="flex shrink-0 items-center gap-10 whitespace-nowrap font-mono text-[12px] uppercase tracking-[4px] text-white/70"
            >
              {ticker.map((item) => (
                <span key={`${cycle}-${item}`} className="flex items-center gap-10">
                  <span>{item}</span>
                  <span className="text-accent">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:gap-x-16 md:px-8">
        <div className="space-y-8">
          {skillBars.slice(0, 4).map((s, i) => (
            <SkillBar key={s.label} {...s} index={i} />
          ))}
        </div>
        <div className="space-y-8">
          {skillBars.slice(4).map((s, i) => (
            <SkillBar key={s.label} {...s} index={i + 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
