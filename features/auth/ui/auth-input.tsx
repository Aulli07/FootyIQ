import type { Dispatch, SetStateAction } from "react";
import { Eye, EyeOff } from "lucide-react";
import type {
  FieldErrors,
  FieldPath,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";

import { icons } from "../data/icons";
import { AuthFieldProps } from "../types/form-fields";


const autocompleteByField: Record<string, string> = {
  identifier: "username",
  username: "username",
  firstName: "given-name",
  lastName: "family-name",
  email: "email",
  phoneNo: "tel",
};

export function AuthInput<TFieldValues extends FieldValues>({
  register,
  label,
  placeholder,
  type,
  autoComplete,
  password = false,
  name,
  fieldClassName,
  errors,
  passwordVisible,
  setPasswordVisible,
}: AuthFieldProps<TFieldValues>) {
  const fieldName = String(name);
  const inputId = `auth-${fieldName}`;
  const errorId = `${inputId}-error`;
  const error = errors[name]?.message as string | undefined;
  const Icon = icons[fieldName];

  return (
    <div className="space-y-2">
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
      >
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            strokeWidth={1.8}
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-light-text-muted dark:text-dark-text-muted"
          />
        )}
        <input
          id={inputId}
          type={type}
          autoComplete={autoComplete ?? (password ? "current-password" : autocompleteByField[fieldName])}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...register(name)}
          className={fieldClassName}
        />
        {password && (
          <button
            type="button"
            onClick={() => setPasswordVisible?.((visible) => !visible)}
            aria-label={passwordVisible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-light-text-muted transition hover:text-emerald-600 dark:text-dark-text-muted dark:hover:text-emerald-400"
          >
            {passwordVisible ? (
              <EyeOff aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Eye aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        )}
      </div>
      {error && (
        <span id={errorId} className="text-xs text-red-500">
          {error}
        </span>
      )}
    </div>
  );
}
