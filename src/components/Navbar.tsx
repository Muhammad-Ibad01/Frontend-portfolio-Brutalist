"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const nav = [
  { href: "#work", label: "WORK" },
  { href: "#about", label: "ABOUT" },
  { href: "#contact", label: "CONTACT" },
];

const container = {
  hidden: { y: -24, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { y: -16, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Navbar() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial="hidden"
      animate="show"
      variants={container}
      className={`fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300 ${
        solid ? "border-white/10 bg-[#0a0a0a]/95 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 md:grid md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8 md:px-8">
        <div className="flex items-center justify-between gap-4 md:contents">
          <motion.div variants={item} className="min-w-0 shrink-0">
            <Link
              href="#top"
              className="font-display text-[28px] leading-none tracking-[0.12em] text-white"
              data-cursor-hover
            >
              MI
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[2px] text-white/70 md:hidden"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-accent">HIRE</span>
          </motion.div>
        </div>

        <motion.ul
          variants={container}
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-3 font-mono text-[11px] tracking-[3px] md:border-t-0 md:pt-0 md:tracking-[3px]"
        >
          {nav.map((n) => (
            <motion.li key={n.href} variants={item}>
              <Link
                href={n.href}
                className="text-white/80 transition-colors hover:text-white"
                data-cursor-hover
              >
                {n.label}
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          variants={item}
          className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[2px] text-white/70 md:flex md:justify-end"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-accent">AVAILABLE FOR HIRE</span>
        </motion.div>
      </nav>
    </motion.header>
  );
}
