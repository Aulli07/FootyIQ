import { SetStateAction, Dispatch } from "react"
import { FieldErrors, FieldPath, FieldValues, UseFormRegister } from "react-hook-form";
import { SignUpFields } from "../types/form-fields";
import { IconName, icons } from "../data/icons";
import { Eye, EyeOff } from "lucide-react";

type AuthFieldProps<TFieldValues extends FieldValues> = {
  label: string;
  placeholder: string;
  type?: string;
  password?: boolean;
  register: UseFormRegister<TFieldValues>;
  fieldClassName: string;
  name: FieldPath<TFieldValues>;
  errors: FieldErrors<SignUpFields>;
  passwordVisible?: boolean;
  setPasswordVisible?: Dispatch<SetStateAction<boolean>>
};


export function Icon({ name, className = "" }: { name: FieldPath<FieldValues>; className?: string }) {
  const IconComponent = icons[name];
  return <IconComponent aria-hidden="true" className={className} strokeWidth={1.8} />;
}

export function AuthInput<TFieldValues extends FieldValues = FieldValues> ({
  register,
  label,
  placeholder,
  type,
  password,
  name,
  fieldClassName,
  errors,
  passwordVisible,
  setPasswordVisible
}: AuthFieldProps<TFieldValues>) {

  return (
    <div className="space-y-2">
      <label
        className="block text-sm font-semibold text-light-text-primary dark:text-dark-text-primary"
      >
        {label}
      </label>
      <input
        type={type}
        autoComplete="name"
        placeholder={placeholder}
        {...register(name)}
        className={fieldClassName}
      />
      {errors.firstName && (
        <span className="text-xs text-red-500">{errors.firstName.message}</span>
      )}
      <Icon
        name={name}
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-light-text-muted dark:text-dark-text-muted"
      />

      {password && (
        <button
          type="button"
          onClick={() => setPasswordVisible?.((visible: boolean) => !visible)}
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
  )
}