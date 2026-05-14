"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";

const GridBackground = dynamic(() => import("@/components/GridBackground"), {
  ssr: false,
  loading: () => null,
});

const name = "MUHAMMAD IBAD";

const letterParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.15 },
  },
};

const letterChild = {
  hidden: { y: 80, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden px-5 pb-16 pt-28 md:px-8"
    >
      <GridBackground />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-grid-overlay bg-grid-size" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-mono text-sm text-accent md:text-base"
        >
          {"// FRONTEND DEVELOPER"}
        </motion.p>

        <motion.h1
          variants={letterParent}
          initial="hidden"
          animate="show"
          className="mt-4 flex flex-wrap font-display text-[clamp(3rem,12vw,7.5rem)] leading-[0.92] tracking-[0.02em] text-white"
          aria-label="Muhammad Ibad — React and Next.js Frontend Developer in Karachi Pakistan"
        >
          {name.split("").map((ch, i) => (
            <motion.span
              key={`${ch}-${i}`}
              variants={letterChild}
              className="inline-block"
              style={{ width: ch === " " ? "0.28em" : undefined }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-6 max-w-2xl font-mono text-sm text-muted md:text-[15px]"
        >
          React & Next.js Engineer · Karachi, Pakistan — JavaScript
          Developer building scalable UI, enterprise portals, and SaaS frontends
          with Tailwind CSS, performance optimization, and REST API integration.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.72 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            href="#work"
            className="inline-flex items-center gap-2 bg-accent px-6 py-3 font-mono text-[11px] uppercase tracking-[3px] text-[#0a0a0a] transition-opacity hover:opacity-90"
            data-cursor-hover
          >
            VIEW WORK <span aria-hidden>→</span>
          </Link>
          <a
            href="/MUHAMMAD_IBAD.pdf"
            download="MUHAMMAD_IBAD.pdf"
            className="inline-flex items-center gap-2 border border-white px-6 py-3 font-mono text-[11px] uppercase tracking-[3px] text-white transition-colors hover:border-accent hover:text-accent"
            data-cursor-hover
          >
            DOWNLOAD CV
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-hidden
      >
        <span className="font-mono text-[10px] uppercase tracking-[4px] text-muted">
          SCROLL
        </span>
        <motion.span
          className="block h-10 w-px bg-gradient-to-b from-accent to-transparent"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
