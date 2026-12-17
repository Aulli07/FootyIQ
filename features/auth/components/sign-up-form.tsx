"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useState } from "react";

import { SignUpFields, signUpSchema } from "../types/form-fields";
import { AuthErrorDialog } from "../ui/auth-error-dialog";
import { authClient } from "@/lib/auth-client";
import { AuthInput } from "../ui/auth-input";
import { AuthSubmit } from "../ui/submit";
import { GoogleRegister } from "./google-workway";



export function SignUpForm() {
  const { 
    handleSubmit, 
    register, 
    formState: { errors, isSubmitting }, 
    setError, 
    clearErrors 
  } = useForm<SignUpFields>({resolver: zodResolver(signUpSchema)});

  const [passwordVisible, setPasswordVisible] = useState(false);
  const router = useRouter();

  const fieldClassName =
    "h-12 w-full rounded-lg border border-light-ui-border bg-light-background-main/70 px-4 text-sm text-light-text-primary outline-none transition placeholder:text-light-text-muted focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 dark:border-dark-ui-border dark:bg-white/[0.04] dark:text-dark-text-primary dark:placeholder:text-dark-text-muted dark:focus:border-emerald-400 dark:focus:ring-emerald-400/10";

  const onSubmit: SubmitHandler<SignUpFields> = async (data) => {
    try {
      const { error } = await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: `${data.firstName} ${data.lastName}`,
        username: data.username,
        displayUsername: data.username,
        phoneNo: data.phoneNo,
      });

      if (error) {
        setError("root", { message: error.message ?? "Unable to create your account" });
        return;
      }

      router.push("/");
    } catch {
      setError("root", { message: "Unable to connect. Please try again." });
    }
  };

  return (
    <form className="space-y-4" aria-label="Sign up form" onSubmit={handleSubmit(onSubmit)}>
      {errors.root?.message && (
        <AuthErrorDialog
          title="Sign up failed"
          message={errors.root.message}
          onClose={() => clearErrors("root")}
        />
      )}
      {/* <div className="space-y-2"> */}
      <AuthInput 
        register={register}
        label="First Name"
        placeholder="Adeola"
        type="text"
        password={false}
        name="firstName"
        fieldClassName={fieldClassName}
        errors={errors}
      />
        {/* <label
          htmlFor="firstName"
          className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
        >
          First name
        </label>
        <input
          id="firstName"
          type="text"
          autoComplete="name"
          placeholder="Adeola"
          {...register("firstName")}
          className={fieldClassName}
        />
        {errors.firstName && (
          <span className="text-xs text-red-500">{errors.firstName.message}</span>
        )} */}
      {/* </div> */}

      {/* <div className="space-y-2">
        <label
          htmlFor="lastName"
          className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
        >
          Last name
        </label>
        <input
          id="lastName"
          type="text"
          autoComplete="family-name"
          placeholder="Balogun"
          {...register("lastName")}
          className={fieldClassName}
        />
        {errors.lastName && (
          <span className="text-xs text-red-500">{errors.lastName.message}</span>
        )}
      </div> */}
      <AuthInput 
        register={register}
        label="Last Name"
        placeholder="Martins"
        type="text"
        password={false}
        name="lastName"
        fieldClassName={fieldClassName}
        errors={errors}
      />

      <AuthInput 
        register={register}
        label="Username"
        placeholder="@adeola_takes"
        type="text"
        password={false}
        name="username"
        fieldClassName={`${fieldClassName} pl-12`}
        errors={errors}
      />

      <AuthInput 
        register={register}
        label="Email"
        placeholder="adeolamartins@gmail.com"
        type="email"
        password={false}
        name="email"
        fieldClassName={`${fieldClassName} pl-12`}
        errors={errors}
      />

      <AuthInput 
        register={register}
        label="Phone Number"
        placeholder="08012345678"
        type="tel"
        password={false}
        name="phoneNo"
        fieldClassName={`${fieldClassName} pl-12`}
        errors={errors}
      />

      <AuthInput 
        register={register}
        label="Password"
        placeholder="*********"
        type={passwordVisible ? "text": "password"}
        password={true}
        name="password"
        fieldClassName={`${fieldClassName} pl-12 pr-12`}
        errors={errors}
        passwordVisible={passwordVisible}
        setPasswordVisible={setPasswordVisible}
      />
      {/* <div className="space-y-2">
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
        {errors.username && (
          <span className="text-xs text-red-500">{errors.username.message}</span>
        )}
      </div> */}

      {/* <div className="space-y-2">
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
        {errors.email && (
          <span className="text-xs text-red-500">{errors.email.message}</span>
        )}
      </div> */}

      {/* <div className="space-y-2">
        <label
          htmlFor="phoneNo"
          className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
        >
          Phone number
        </label>
        <div className="relative">
          <Phone
            aria-hidden="true"
            strokeWidth={1.8}
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-light-text-muted dark:text-dark-text-muted"
          />
          <input
            id="phoneNo"
            type="tel"
            autoComplete="tel"
            aria-required="true"
            placeholder="08012345678 or +234 801 234 5678"
            {...register("phoneNo")}
            className={`${fieldClassName} pl-12`}
          />
        </div>
        {errors.phoneNo && (
          <span className="text-xs text-red-500">{errors.phoneNo.message}</span>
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
        {errors.password && (
          <span className="text-xs text-red-500">{errors.password.message}</span>
        )}
      </div> */}

      <AuthSubmit 
        isSubmitting={isSubmitting}
        label="Create Account"
        labelInProgress="Creating account..."
      />
      {/* <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-14 w-full items-center justify-center gap-2 rounded-lg border border-emerald-700/30 bg-emerald-600 text-base font-bold text-white shadow-lg shadow-emerald-700/10 transition hover:bg-emerald-700 active:scale-[0.99] dark:border-emerald-300/20 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
      >
        {isSubmitting ? "Creating account..." : "Create Account"}{" "}
        <span aria-hidden="true" className="text-lg">
          →
        </span>
      </button> */}

      <div className="flex items-center gap-3 text-sm text-light-text-muted dark:text-dark-text-muted">
        <div className="h-px flex-1 bg-light-ui-border dark:bg-dark-ui-border" />
        <span>or sign up with</span>
        <div className="h-px flex-1 bg-light-ui-border dark:bg-dark-ui-border" />
      </div>

      <GoogleRegister />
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