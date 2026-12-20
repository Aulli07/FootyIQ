import type { Dispatch, SetStateAction } from "react";
import type {
  FieldErrors,
  FieldPath,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";

import { z } from "zod";



const normalizePhoneNumber = (value: string) => {
  const compact = value.trim().replace(/[\s()-]/g, "");
  return compact.replace(/^\+?234(?=\d{10}$)/, "0");
};

const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Username must be at least 3 characters")
  .max(20, "Username must be at most 20 characters")
  .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers and underscores allowed");

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Enter a valid email address"));

export const signInSchema = z.object({
  identifier: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Enter a valid username or email")
    .refine((val) =>
        usernameSchema.safeParse(val).success ||
        emailSchema.safeParse(val).success,
      "Enter a valid username or email"
    ),
  password: z.string().min(8, "Invalid password")
});

export const signUpSchema = z.object({
  username: usernameSchema,
  email: emailSchema,
  password: z.string().min(8),
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  phoneNo: z
    .string()
    .transform(normalizePhoneNumber)
    .pipe(z.string().regex(/^\d{11}$/, "Enter a valid 11-digit Nigerian phone number")),
})

export type SignInFields = z.infer<typeof signInSchema>;
export type SignUpFields = z.infer<typeof signUpSchema>;



export type AuthFieldProps<TFieldValues extends FieldValues> = {
  label: string;
  placeholder: string;
  type: string;
  autoComplete?: string;
  password?: boolean;
  register: UseFormRegister<TFieldValues>;
  fieldClassName: string;
  name: FieldPath<TFieldValues>;
  errors: FieldErrors<TFieldValues>;
  passwordVisible?: boolean;
  setPasswordVisible?: Dispatch<SetStateAction<boolean>>;
};