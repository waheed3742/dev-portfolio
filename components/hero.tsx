"use client";

import { motion } from "framer-motion";
import { site, heroStats } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-40 pb-28 md:pt-52 md:pb-40"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface/60 px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wide text-fg/80">
              {site.availability}
            </span>
          </span>
          <span className="font-mono text-[11px] tracking-wide text-soft">
            · {site.location}
          </span>
        </motion.div>

        <h1 className="fraunces-display text-display font-normal text-fg">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            Full-stack engineering
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="block italic text-muted"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 40' }}
          >
            without the usual compromises.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20"
        >
          <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            Five years building and shipping end-to-end products on{" "}
            <span className="text-fg">Laravel</span> and the{" "}
            <span className="text-fg">MERN stack</span> — for funded teams that
            need one senior engineer who owns the backend, the API, and the
            interface, rather than three juniors who each own a slice.
          </p>

          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-all hover:-translate-y-0.5 hover:bg-accent"
              >
                Start a conversation
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M3 9L9 3M9 3H4M9 3V8"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-fg/20 px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/40"
              >
                Review case studies
              </a>
            </div>
            <span className="font-mono text-[11px] tracking-wide text-soft">
              {site.responseTime} · EU/UK friendly hours
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-24 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-hairline pt-10 md:grid-cols-4"
        >
          {heroStats.map((s) => (
            <div key={s.k}>
              <div className="eyebrow mb-2">{s.k}</div>
              <div className="text-sm font-medium text-fg">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
