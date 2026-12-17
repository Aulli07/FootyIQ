"use client";

import { X } from "lucide-react";

type AuthErrorDialogProps = {
  title: string;
  message: string;
  onClose: () => void;
};

export function AuthErrorDialog({ title, message, onClose }: AuthErrorDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="auth-error-title"
        className="relative w-full max-w-sm rounded-xl border border-light-ui-border bg-light-background-card p-6 text-light-text-primary shadow-2xl dark:border-dark-ui-border dark:bg-dark-background-card dark:text-dark-text-primary"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close error message"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md text-light-text-muted transition hover:bg-black/5 hover:text-light-text-primary dark:text-dark-text-muted dark:hover:bg-white/10 dark:hover:text-dark-text-primary"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
        <h2 id="auth-error-title" className="pr-8 text-lg font-bold">
          {title}
        </h2>
        <p className="mt-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
          {message}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 h-10 w-full rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
        >
          Try again
        </button>
      </div>
    </div>
  );
}