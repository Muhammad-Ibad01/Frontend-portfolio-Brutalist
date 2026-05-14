"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type StatDef = {
  label: string;
  target: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
};

const stats: StatDef[] = [
  { label: "YEARS EXPERIENCE", target: 5, suffix: "+" },
  { label: "PROJECTS SHIPPED", target: 18, suffix: "+" },
  { label: "PERF BOOST AVG.", target: 35, suffix: "%" },
  { label: "COMPANIES", target: 4, suffix: "" },
];

function StatCard({ def }: { def: StatDef }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, def.target, {
      duration: 2.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        const d = def.decimals ?? 0;
        const rounded =
          d > 0 ? Math.min(def.target, Number(latest.toFixed(d))) : Math.round(latest);
        setValue(rounded);
      },
    });
    return () => controls.stop();
  }, [def.decimals, def.target, inView]);

  return (
    <div ref={ref} className="border-t border-accent pt-5">
      <p className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-none tracking-[0.06em] text-white">
        {def.prefix}
        {value}
        {def.suffix}
      </p>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[4px] text-muted">
        {def.label}
      </p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative z-10 border-t border-white/10 px-5 py-24 md:px-8">
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay bg-grid-size opacity-40" />

      <div className="relative mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="font-display text-4xl uppercase tracking-[0.12em] text-white md:text-5xl"
        >
          ABOUT
        </motion.h2>
        <div className="mt-4 h-1 w-24 bg-accent" />

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="grid grid-cols-2 gap-x-8 gap-y-12"
          >
            {stats.map((s) => (
              <StatCard key={s.label} def={s} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="space-y-8"
          >
            <div className="h-px w-full bg-accent/80" />
            <p className="font-mono text-sm leading-relaxed text-white/80 md:text-[15px]">
              I am a <strong className="text-white">Frontend Developer</strong> and{" "}
              <strong className="text-white">Next.js Engineer</strong> focused on{" "}
              <strong className="text-white">enterprise portal development</strong>,{" "}
              <strong className="text-white">SaaS frontend engineering</strong>, and{" "}
              <strong className="text-white">performance optimization</strong>. I ship{" "}
              <strong className="text-white">responsive web design</strong>, accessible UI
              systems, and <strong className="text-white">REST API integration</strong> for
              teams across Pakistan and the Middle East.
            </p>
            <p className="font-mono text-sm leading-relaxed text-muted md:text-[15px]">
              Keywords: <span className="text-white/70">React Developer</span>,{" "}
              <span className="text-white/70">JavaScript Developer Karachi</span>,{" "}
              <span className="text-white/70">UI Developer Pakistan</span>,{" "}
              <span className="text-white/70">Tailwind CSS Developer</span>,{" "}
              <span className="text-white/70">Full Stack Frontend</span>, and{" "}
              <span className="text-white/70">Web Application Developer</span> workflows.
            </p>
            <div className="h-px w-full bg-accent/80" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
