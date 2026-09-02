"use client";

import { Reveal } from "@/components/Reveal";
import { motion, useReducedMotion } from "framer-motion";

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="pointer-events-none absolute -top-52 left-1/2 h-[720px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-60 right-[-180px] h-[720px] w-[720px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_10%,rgba(34,211,238,0.08),transparent_60%),radial-gradient(900px_520px_at_80%_0%,rgba(59,130,246,0.08),transparent_55%)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-white/5 px-3 py-1 text-xs font-medium text-white/70 shadow-sm backdrop-blur">
                AVAILABLE_FOR_NEW_OPPORTUNITIES
              </p>
            </Reveal>

            <Reveal delayMs={80}>
              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                Rahil Kunwar
                <span className="block bg-gradient-to-r from-cyan-300 to-sky-200 bg-clip-text text-transparent">
                  Full Stack Engineer
                </span>
                <span className="block text-white/85">& UI Specialist</span>
              </h1>
            </Reveal>

            <Reveal delayMs={140}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-white/70 sm:text-lg">
                A versatile tech enthusiast & developer with expertise in modern
                full‑stack development. I build clean interfaces, reliable APIs,
                and scalable data layers.
              </p>
            </Reveal>

            <Reveal delayMs={220}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  className="inline-flex h-11 items-center justify-center rounded-full bg-cyan-300 px-5 text-sm font-semibold text-[#041018] shadow-sm transition hover:brightness-105"
                  href="#projects"
                >
                  View Projects
                </a>
                <a
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-white/10"
                  href="#contact"
                >
                  Get in touch
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={160} className="lg:justify-self-end">
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(600px_220px_at_60%_10%,rgba(34,211,238,0.16),transparent_60%)]" />
            <motion.div
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b1930] via-[#071022] to-[#081a1a]"
              initial={reduce ? false : { scale: 0.98, rotate: -0.6 }}
              animate={reduce ? undefined : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <img
                src="/profile.png"
                alt="Portrait"
                className="w-full h-full object-cover"
                style={{ position: 'relative', zIndex: 50 }}
              />
              
              <div className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur z-50">
                FULL_STACK_DEVELOPER
              </div>
            </motion.div>
          </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

