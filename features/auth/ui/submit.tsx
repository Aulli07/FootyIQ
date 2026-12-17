export function AuthSubmit({
  isSubmitting,
  label,
  labelInProgress
}: {
  isSubmitting: boolean;
  label: string;
  labelInProgress: string;
}) {
  return (
    <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-14 w-full items-center justify-center gap-2 rounded-lg border border-emerald-700/30 bg-emerald-600 text-base font-bold text-white shadow-lg shadow-emerald-700/10 transition hover:bg-emerald-700 active:scale-[0.99] dark:border-emerald-300/20 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
      >
        {isSubmitting ? labelInProgress : label}{" "}
        <span aria-hidden="true" className="text-lg">
          →
        </span>
      </button>
  )
}