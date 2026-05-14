"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-10 md:px-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 text-center font-mono text-[11px] uppercase tracking-[3px] text-muted md:justify-between"
      >
        <p className="flex flex-wrap items-center justify-center gap-3">
          <span>© 2026 Muhammad Ibad</span>
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
          <span>Built with Next.js</span>
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
          <span>Karachi, Pakistan</span>
        </p>
      </motion.div>
    </footer>
  );
}
