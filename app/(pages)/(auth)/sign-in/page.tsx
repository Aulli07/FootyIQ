import { SignInForm } from "@/features/auth/components/sign-in-form";
import FootballLogo from "@/shared/components/football-logo";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";


export default function SignInPage() {
  return (
    <main className="relative mx-auto min-h-[100dvh] w-full max-w-md px-5 py-5 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-64 max-w-sm rounded-full bg-emerald-500/[0.06] blur-3xl dark:bg-emerald-400/[0.05]"
      />

      <header className="relative mb-8 flex h-12 items-center justify-between">
        <Link
          href="/"
          aria-label="Back to FootyIQ home"
          className="flex h-11 w-11 items-center justify-center text-light-text-secondary transition hover:text-emerald-600 dark:text-dark-text-secondary dark:hover:text-emerald-400"
        >
          <ArrowLeft aria-hidden="true" strokeWidth={2} className="h-6 w-6" />
        </Link>
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="Footy IQ home"
        >
          <FootballLogo className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
          <span className="text-xl font-extrabold tracking-wide text-light-text-primary dark:text-dark-text-primary">
            FOOTY
            <span className="text-emerald-600 dark:text-emerald-400"> IQ</span>
          </span>
        </Link>
        <div className="h-11 w-11" />
      </header>

      <section className="relative w-full">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-light-text-primary dark:text-dark-text-primary">
            Welcome back
          </h1>
        </div>

        <div className="mt-9 space-y-3 rounded-2xl border border-light-ui-border bg-light-background-card p-5 shadow-xl shadow-slate-300/20 dark:border-dark-ui-border dark:bg-dark-background-card/90 dark:shadow-black/20 sm:p-6">
          <SignInForm />
          <p className="pt-1 text-center text-sm text-light-text-secondary dark:text-dark-text-secondary">
            New to Footy IQ?{" "}
            <Link
              href="/sign-up"
              className="font-bold text-emerald-700 transition hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              Sign up
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}