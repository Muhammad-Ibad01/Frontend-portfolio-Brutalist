"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, FormEvent } from "react";

const email = "ibadfiction@gmail.com";
const phoneDisplay = "+92 312 2952006";
const phoneTel = "+923122952006";

const social = [
  {
    label: "GitHub",
    href: "https://github.com/ibadfiction",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <path
          fill="currentColor"
          d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.43 7.86 10.96.58.1.79-.25.79-.56 0-.28-.01-1.02-.01-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.2-3.08-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.21-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.06.75.8 1.19 1.82 1.19 3.08 0 5.42-2.69 6.38-5.26 6.67.42.36.8 1.08.8 2.18 0 1.57-.01 2.84-.01 3.23 0 .31.21.67.8.56A10.5 10.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-ibad",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <path
          fill="currentColor"
          d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM.5 8.5h4V23h-4V8.5ZM8.5 8.5h3.8v2h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6v8.5h-4V15c0-1.8 0-4-2.4-4-2.4 0-2.8 1.9-2.8 3.8V23h-4V8.5Z"
        />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923122952006",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <path
          fill="currentColor"
          d="M20.5 3.5A9.9 9.9 0 0 0 3.9 20.1L3 23l3-.9A9.9 9.9 0 1 0 20.5 3.5Zm-5.3 14.2c-.2.6-1.2 1.1-1.7 1.1-.4 0-.8.2-2.5-.5-2.1-.9-3.5-3-3.6-3.1-.1-.2-.9-1.3-.9-2.5s.6-1.8.8-2c.2-.2.4-.3.6-.3h.8c.2 0 .4 0 .6.4.2.6.8 1.9.8 2.1 0 .2 0 .4-.1.6-.1.2-.3.3-.4.5-.1.1-.3.3-.1.5.2.2.9 1.3 2 2.1 1.4 1 2.5 1.3 2.9 1.4.4.1.6-.1.8-.3.2-.3.9-1.1 1.1-1.5.2-.4.2-.7.1-.8-.1-.1-.4-.3-.8-.5Z"
        />
      </svg>
    ),
  },
];

export default function Contact() {
  const [toast, setToast] = useState(false);

  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* fallback ignored */
    }
    setToast(true);
    window.setTimeout(() => setToast(false), 2200);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const from = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${from}\n\n${message}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative z-10 border-t border-white/10 px-5 py-24 md:px-8">
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay bg-grid-size opacity-25" />

      <div className="relative mx-auto max-w-6xl min-w-0">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="font-display text-[clamp(2.5rem,8vw,5rem)] uppercase leading-none tracking-[0.08em] text-white [overflow-wrap:anywhere]"
        >
          LET&apos;S BUILD SOMETHING.
        </motion.h2>
        <div className="mt-6 h-1 w-32 bg-accent" />

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="space-y-8"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[3px] text-muted">
                Email
              </p>
              <button
                type="button"
                onClick={copyMail}
                className="mt-2 block max-w-full break-words text-left font-mono text-lg text-white transition-colors hover:text-accent md:text-xl"
                data-cursor-hover
              >
                {email}
              </button>
              <p className="mt-2 font-mono text-xs text-muted">Click to copy</p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[3px] text-muted">
                Phone
              </p>
              <a
                href={`tel:${phoneTel}`}
                className="mt-2 block font-mono text-lg text-white transition-colors hover:text-accent md:text-xl"
                data-cursor-hover
              >
                {phoneDisplay}
              </a>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[3px] text-muted">
                Social
              </p>
              <div className="mt-4 flex flex-wrap gap-6">
                {social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[3px] text-white/80 transition-colors hover:text-accent"
                    data-cursor-hover
                  >
                    <span className="text-white">{s.icon}</span>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            onSubmit={onSubmit}
            className="space-y-5 border border-white/10 bg-[#050505] p-6 md:p-8"
          >
            <div>
              <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-[3px] text-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-2 w-full border border-white/15 bg-transparent px-3 py-3 font-mono text-sm text-white outline-none transition-colors focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[3px] text-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full border border-white/15 bg-transparent px-3 py-3 font-mono text-sm text-white outline-none transition-colors focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-[3px] text-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-2 w-full resize-y border border-white/15 bg-transparent px-3 py-3 font-mono text-sm text-white outline-none transition-colors focus:border-accent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-accent py-3 font-mono text-[11px] uppercase tracking-[3px] text-[#0a0a0a] transition-opacity hover:opacity-90"
              data-cursor-hover
            >
              SEND VIA EMAIL CLIENT
            </button>
            <p className="font-mono text-[11px] text-muted">
              Opens your mail app — no server backend on this static portfolio.
            </p>
          </motion.form>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-8 left-1/2 z-[10000] -translate-x-1/2 border border-accent bg-[#0a0a0a] px-5 py-3 font-mono text-[11px] uppercase tracking-[3px] text-white shadow-card-glow"
            role="status"
          >
            Copied {email}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
