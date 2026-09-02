"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "View Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#061225]/60 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a className="font-semibold tracking-tight text-white" href="#top">
          RAHIL_KUNWAR
        </a>

        <nav className="hidden items-center gap-8 sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              className="relative text-sm font-medium text-white/70 transition hover:text-white"
              href={l.href}
            >
              {l.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-cyan-300/70 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            className="hidden items-center rounded-full border border-cyan-400/25 bg-white/5 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-white/10 sm:inline-flex"
            href="#contact"
          >
            Let’s talk
          </a>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10 sm:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-[#061225]/90 backdrop-blur sm:hidden">
          <div className="mx-auto w-full max-w-6xl px-5 py-3">
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                  href={l.href}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <a
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-cyan-300 px-3 py-2 text-sm font-bold text-[#041018] transition hover:brightness-105"
                href="#contact"
                onClick={() => setOpen(false)}
              >
                Let’s talk
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

