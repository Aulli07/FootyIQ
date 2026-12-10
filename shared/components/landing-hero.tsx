"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CircleDot, Menu, X, Zap } from "lucide-react";
import { oswald, poppins } from "@/app/font-icons/fonts";

export default function LandingHero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="relative min-h-[calc(100vh)] overflow-hidden px-5 pt-5 sm:px-8 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 mx-auto h-72 max-w-xl rounded-full bg-emerald-500/[0.06] blur-3xl dark:bg-emerald-400/[0.05]"
      />

      <nav
        className="relative mx-auto flex h-16 max-w-6xl items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Footy IQ home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CircleDot
              aria-hidden="true"
              strokeWidth={1.8}
              className="h-6 w-6"
            />
          </span>
          <span
            className={`${poppins.className} text-lg font-extrabold tracking-[0.04em] text-light-text-primary dark:text-dark-text-primary`}
          >
            FOOTY IQ
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/sign-in"
            className={`hidden rounded-lg border border-light-ui-border bg-light-background-card px-5 py-2.5 text-sm font-semibold text-light-text-primary shadow-sm transition hover:border-emerald-500/50 hover:text-emerald-600 sm:inline-flex dark:border-dark-ui-border dark:bg-dark-background-card dark:text-dark-text-primary dark:hover:border-emerald-400/40 dark:hover:text-emerald-400 ${poppins.className}`}
          >
            Sign In
          </Link>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="landing-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-transparent text-light-text-secondary transition hover:border-light-ui-border hover:bg-light-background-card dark:text-dark-text-secondary dark:hover:border-dark-ui-border dark:hover:bg-white/5"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>

        {menuOpen ? (
          <div
            id="landing-menu"
            className={`absolute right-0 top-14 z-20 w-48 rounded-lg border border-light-ui-border bg-light-background-card p-2 shadow-xl dark:border-dark-ui-border dark:bg-dark-background-card ${poppins.className}`}
          >
            <Link
              href="/sign-in"
              className="block rounded-md px-3 py-2.5 text-sm font-semibold hover:bg-emerald-500/10 sm:hidden"
            >
              Sign in
            </Link>
            <Link
              href="/compare"
              className="block rounded-md px-3 py-2.5 text-sm font-semibold hover:bg-emerald-500/10"
            >
              Compare
            </Link>
            <Link
              href="/posts"
              className="block rounded-md px-3 py-2.5 text-sm font-semibold hover:bg-emerald-500/10"
            >
              Community
            </Link>
          </div>
        ) : null}
      </nav>

      <section className="relative mx-auto flex max-w-4xl flex-col items-center pt-12 text-center sm:pt-16 lg:pt-20">
        <div
          className={`mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-light-text-secondary dark:border-emerald-400/20 dark:bg-emerald-400/[0.06] dark:text-dark-text-secondary sm:text-sm ${poppins.className}`}
        >
          <Zap
            aria-hidden="true"
            fill="currentColor"
            className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
          />
          The football debate arena
        </div>

        <h1
          className={`max-w-3xl ${poppins.className} text-[2.55rem] font-black leading-[1.02] uppercase text-light-text-primary dark:text-dark-text-primary sm:text-6xl lg:text-7xl`}
        >
          Settle the debate with
          <span className="block text-emerald-700 dark:text-emerald-400">
            real football data.
          </span>
        </h1>

        <p
          className={`mt-6 max-w-2xl text-base leading-7 text-light-text-secondary dark:text-dark-text-secondary sm:text-lg sm:leading-8 ${poppins.className}`}
        >
          Stop guessing. Compare players
        </p>

        <div className="mt-9 flex w-full max-w-xl flex-col gap-3 sm:mt-10">
          <Link
            href="/sign-up"
            className={`flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-base font-bold text-white shadow-lg shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:bg-emerald-700 dark:border dark:border-emerald-400/25 dark:bg-emerald-500 dark:text-slate-950 dark:shadow-black/20 dark:hover:bg-emerald-400 ${poppins.className}`}
          >
            Create Account
            <ArrowRight
              aria-hidden="true"
              strokeWidth={2.2}
              className="h-5 w-5"
            />
          </Link>
          <Link
            href="/sign-in"
            className={`flex h-14 w-full items-center justify-center rounded-lg border border-light-ui-border bg-light-background-card px-5 text-base font-bold text-light-text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500/50 dark:border-dark-ui-border dark:bg-dark-background-card/60 dark:text-dark-text-primary dark:hover:border-emerald-400/40 ${poppins.className}`}
          >
            Sign In to Your Feed
          </Link>
        </div>

        <p
          className={`mt-7 flex max-w-xl flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium text-light-text-muted dark:text-dark-text-muted sm:text-sm ${poppins.className}`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="text-emerald-500">✓</span>
            50+ Leagues
          </span>
          <span aria-hidden="true">•</span>
          <span>Head-to-Head Compare</span>
          <span aria-hidden="true">•</span>
          <span>Live Fan Debates</span>
        </p>
      </section>
    </main>
  );
}
