"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";

import { SignUpFields, signUpSchema } from "../types/form-fields";

export function SignUpForm() {
  const { register } = useForm<SignUpFields>({
    resolver: zodResolver(signUpSchema)
  });
  const [passwordVisible, setPasswordVisible] = useState(false);

  const fieldClassName =
    "h-12 w-full rounded-lg border border-light-ui-border bg-light-background-main/70 px-4 text-sm text-light-text-primary outline-none transition placeholder:text-light-text-muted focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 dark:border-dark-ui-border dark:bg-white/[0.04] dark:text-dark-text-primary dark:placeholder:text-dark-text-muted dark:focus:border-emerald-400 dark:focus:ring-emerald-400/10";

  return (
    <form className="space-y-4" aria-label="Sign up form">
      <div className="space-y-2">
        <label
          htmlFor="displayName"
          className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
        >
          Display name
        </label>
        <input
          id="displayName"
          type="text"
          autoComplete="name"
          placeholder="Adeola Balogun"
          {...register("firstName")}
          className={fieldClassName}
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="username"
          className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
        >
          Username / Handle
        </label>
        <div className="relative">
          <UserRound
            aria-hidden="true"
            strokeWidth={1.8}
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-light-text-muted dark:text-dark-text-muted"
          />
          <input
            id="username"
            type="text"
            autoComplete="username"
            placeholder="@ adeola_takes"
            {...register("username")}
            className={`${fieldClassName} pl-12`}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
        >
          Email address
        </label>
        <div className="relative">
          <Mail
            aria-hidden="true"
            strokeWidth={1.8}
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-light-text-muted dark:text-dark-text-muted"
          />
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="adeola@footyiq.com"
            {...register("email")}
            className={`${fieldClassName} pl-12`}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
        >
          Password
        </label>
        <div className="relative">
          <LockKeyhole
            aria-hidden="true"
            strokeWidth={1.8}
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-light-text-muted dark:text-dark-text-muted"
          />
          <input
            id="password"
            type={passwordVisible ? "text" : "password"}
            autoComplete="new-password"
            placeholder="••••••••••••"
            {...register("password")}
            className={`${fieldClassName} pl-12 pr-12`}
          />
          <button
            type="button"
            onClick={() => setPasswordVisible((visible) => !visible)}
            aria-label={passwordVisible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-light-text-muted transition hover:text-emerald-600 dark:text-dark-text-muted dark:hover:text-emerald-400"
          >
            {passwordVisible ? (
              <EyeOff aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Eye aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="flex h-14 w-full items-center justify-center gap-2 rounded-lg border border-emerald-700/30 bg-emerald-600 text-base font-bold text-white shadow-lg shadow-emerald-700/10 transition hover:bg-emerald-700 active:scale-[0.99] dark:border-emerald-300/20 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
      >
        Create Account{" "}
        <span aria-hidden="true" className="text-lg">
          →
        </span>
      </button>

      <div className="flex items-center gap-3 text-sm text-light-text-muted dark:text-dark-text-muted">
        <div className="h-px flex-1 bg-light-ui-border dark:bg-dark-ui-border" />
        <span>or sign up with</span>
        <div className="h-px flex-1 bg-light-ui-border dark:bg-dark-ui-border" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="flex h-12 items-center justify-center gap-2 rounded-lg border border-light-ui-border bg-light-background-card text-sm font-bold text-light-text-primary transition hover:border-emerald-500/50 dark:border-dark-ui-border dark:bg-transparent dark:text-dark-text-primary dark:hover:border-emerald-400/40"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full text-sm font-black text-[#4285f4]">
            G
          </span>
          Google
        </button>
      </div>

      <p className="pt-1 text-center text-sm text-light-text-secondary dark:text-dark-text-secondary">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-bold text-emerald-700 transition hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}