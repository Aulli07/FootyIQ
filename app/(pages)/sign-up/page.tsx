import { SignUpForm } from "@/features/auth/components/sign-up-form";

export default function SignUpPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md items-center px-4 py-12">
      <section className="w-full rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900">
        <h1 className="text-2xl font-semibold">Create your FootyIQ account</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          Sign up to join the FootyIQ community.
        </p>
        <div className="mt-6">
          <SignUpForm />
        </div>
      </section>
    </main>
  );
}
