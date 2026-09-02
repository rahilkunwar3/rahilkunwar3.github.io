"use client";

import { useMemo, useState } from "react";
import { apiFetch } from "@/lib/api";

type ContactPayload = {
  name: string;
  email: string;
  subject?: string;
  message: string;
  website?: string;
};

function isEmail(value: string) {
  const trimmed = value.trim();
  const isFormatted = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const isFirstLetterLower = /^[a-z]/.test(trimmed);
  return isFormatted && isFirstLetterLower;
}


export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<
    | { state: "idle" }
    | { state: "sending" }
    | { state: "success"; msg: string }
    | { state: "error"; msg: string }
  >({ state: "idle" });

  const canSubmit = useMemo(() => {
    if (status.state === "sending") return false;
    if (name.trim().length < 2) return false;
    if (!isEmail(email)) return false;
    if (message.trim().length < 10) return false;
    return true;
  }, [name, email, message, status.state]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus({ state: "sending" });

    const payload: ContactPayload = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() ? subject.trim() : undefined,
      message: message.trim(),
      website: website.trim() ? website.trim() : undefined,
    };

    const res = await apiFetch<{ ok: true; id: string }>("/api/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setStatus({ state: "error", msg: res.error });
      return;
    }

    setStatus({ state: "success", msg: "Thanks! Your message was sent." });
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setWebsite("");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Name
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-950 shadow-sm outline-none ring-sky-500/30 transition focus:ring-4 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50"
            placeholder="Your full name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Email
          </span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-950 shadow-sm outline-none ring-sky-500/30 transition focus:ring-4 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50"
            placeholder="you@example.com"
            autoComplete="email"
            required
            inputMode="email"
          />
        </label>
      </div>

      <label className="mt-4 grid gap-2">
        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Subject (optional)
        </span>
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-950 shadow-sm outline-none ring-sky-500/30 transition focus:ring-4 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50"
          placeholder="Project inquiry"
          maxLength={120}
        />
      </label>

      {/* Honeypot: keep hidden from real users */}
      <label className="sr-only">
        Website
        <input
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>

      <label className="mt-4 grid gap-2">
        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Message
        </span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-32 rounded-xl border border-zinc-200 bg-white px-3 py-3 text-sm text-zinc-950 shadow-sm outline-none ring-sky-500/30 transition focus:ring-4 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50"
          placeholder="Tell me what you’re building and how I can help."
          required
          minLength={10}
          maxLength={2000}
        />
      </label>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-950 px-5 text-sm font-medium text-white shadow-sm transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          {status.state === "sending" ? "Sending..." : "Send message"}
        </button>

        {status.state === "success" ? (
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
            {status.msg}
          </p>
        ) : null}
        {status.state === "error" ? (
          <p className="text-sm font-medium text-red-700 dark:text-red-300">
            {status.msg}
          </p>
        ) : null}
        {status.state === "idle" ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Or email: <span className="font-medium">you@example.com</span>
          </p>
        ) : null}
      </div>
    </form>
  );
}

