"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";
import { Terminal } from "@/components/terminal";
import { CodeRain } from "@/components/code-rain";
import { ArrowRightIcon } from "@/components/icons";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden">
      <CodeRain
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
        density={0.0012}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid mask-radial-faded" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,var(--accent-glow),transparent_70%)]" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-6 pb-20 pt-32 sm:pt-36 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-44">
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          <motion.div variants={item}>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
              <span
                className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-success"
                style={{ ["--pulse-color" as string]: "var(--success)" }}
              />
              Available for work
            </p>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-[3.6rem]"
          >
            {profile.name}
            <span className="mt-3 block text-2xl font-medium text-fg-muted sm:text-3xl lg:text-4xl">
              {profile.role}
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
            >
              View Projects
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.social.resume}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-elevated px-5 py-2.5 font-mono text-sm text-fg transition-colors duration-200 hover:border-fg-faint"
            >
              <span className="text-accent" aria-hidden="true">$</span>
              cat resume.pdf
            </a>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-10 font-mono text-xs text-fg-faint"
          >
            web · mobile · devops · automation · ai
          </motion.p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
