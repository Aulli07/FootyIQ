"use client";

import Link from "next/link";
import router from "next/router";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useState } from "react";

import { SignInFields, signInSchema } from "../types/form-fields";
import { AuthErrorDialog } from "../ui/auth-error-dialog";
import { authClient } from "@/lib/auth-client";
import { AuthInput } from "../ui/auth-input";
import { AuthSubmit } from "../ui/submit";
import { GoogleRegister } from "./google-workway";


export function SignInForm() {
  const { 
    handleSubmit, 
    register, 
    formState: { errors, isSubmitting }, 
    setError, 
    clearErrors 
  } = useForm<SignInFields>({resolver: zodResolver(signInSchema)});

  const [passwordVisible, setPasswordVisible] = useState(false);

  const fieldClassName =
    "h-12 w-full rounded-lg border border-light-ui-border bg-light-background-main/70 px-4 text-sm text-light-text-primary outline-none transition placeholder:text-light-text-muted focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 dark:border-dark-ui-border dark:bg-white/[0.04] dark:text-dark-text-primary dark:placeholder:text-dark-text-muted dark:focus:border-emerald-400 dark:focus:ring-emerald-400/10";

  const onSubmit: SubmitHandler<SignInFields> =  async (data) => {
    const isEmail = data.identifier.includes("@");

    if (!data) return null;
    const { error } = isEmail
      ? await authClient.signIn.email({ email: data.identifier, password: data.password })
      : await authClient.signIn.username({ username: data.identifier, password: data.password }); 

    if (error) {
      setError("root", { message: error.message ?? "Invalid credentials" });
      return;
    }

    router.push("/");
  }

  return (
    <form className="space-y-5" aria-label="Sign in form" onSubmit={handleSubmit(onSubmit)}>
      {errors.root?.message && (
        <AuthErrorDialog
          title="Sign in failed"
          message={errors.root.message}
          onClose={() => clearErrors("root")}
        />
      )}

      <AuthInput 
        register={register}
        label="Email or Username"
        placeholder="Adeola_123"
        type="text"
        password={false}
        name="identifier"
        fieldClassName={`${fieldClassName} pl-12`}
        errors={errors}
      />

      <AuthInput 
        register={register}
        label="Password"
        placeholder="********"
        type={passwordVisible ? "text" : "password"}
        password={true}
        name="password"
        fieldClassName={`${fieldClassName} pl-12 pr-12`}
        errors={errors}
        passwordVisible={passwordVisible}
        setPasswordVisible={setPasswordVisible}
      />

      <div className="flex justify-end">
        <Link
          href="#"
          className="text-sm font-medium text-emerald-700 transition hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          Forgot password?
        </Link>
      </div>
      {/* <div className="space-y-2">
        <label
          htmlFor="username"
          className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
        >
          Email or Username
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
            placeholder="e.g alwell123"
            {...register("identifier")}
            className={`${fieldClassName} pl-12`}
          />
        </div>
        {errors.identifier && (
          <span className="text-xs text-red-500">{errors.identifier.message}</span>
        )}
      </div> */}

      {/* <div className="space-y-2">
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
            autoComplete="current-password"
            placeholder="••••••••••"
            {...register("password", {
              required: true,

            })}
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
        {errors.password && (
          <span className="text-red-500 text-xs">{errors.password.message}</span>
        )} */}
        {/* <div className="flex justify-end">
          <Link
            href="#"
            className="text-sm font-medium text-emerald-700 transition hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            Forgot password?
          </Link>
        </div>
      </div> */}

      {/* <button
        type="submit"
        className="flex h-14 w-full items-center justify-center gap-2 rounded-lg border border-emerald-700/30 bg-emerald-600 text-base font-bold text-white shadow-lg shadow-emerald-700/10 transition hover:bg-emerald-700 active:scale-[0.99] dark:border-emerald-300/20 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
      >
        
        Sign In{" "}
        <span aria-hidden="true" className="text-lg">
          →
        </span>
      </button> */}

      <AuthSubmit
        isSubmitting={isSubmitting}
        label="Sign In"
        labelInProgress="Signing up"
      />

      <div className="flex items-center gap-3 text-sm text-light-text-muted dark:text-dark-text-muted">
        <div className="h-px flex-1 bg-light-ui-border dark:bg-dark-ui-border" />
        <span>or continue with</span>
        <div className="h-px flex-1 bg-light-ui-border dark:bg-dark-ui-border" />
      </div>

      {/* <div className="grid gap-3">
        <button
          type="button"
          className="flex h-12 items-center justify-center gap-2 rounded-lg border border-light-ui-border bg-light-background-card text-sm font-bold text-light-text-primary transition hover:border-emerald-500/50 dark:border-dark-ui-border dark:bg-transparent dark:text-dark-text-primary dark:hover:border-emerald-400/40"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full text-sm font-black text-[#4285f4]">
            G
          </span>
          Google
        </button>
      </div> */}
      <GoogleRegister />
    </form>
  );
}
