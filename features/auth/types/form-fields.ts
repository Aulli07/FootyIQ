import { z } from "zod";


const normalizePhoneNumber = (value: string) => {
  const compact = value.trim().replace(/[\s()-]/g, "");
  return compact.replace(/^\+?234(?=\d{10}$)/, "0");
};

const usernameSchema = z
  .string()
  .trim()
  .min(3, "Username must be at least 3 characters")
  .max(20, "Username must be at most 20 characters")
  .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers and underscores allowed");

const emailSchema = z
  .string()
  .trim()
  .pipe(z.email("Enter a valid email address"));

export const signInSchema = z.object({
  identifier: z
    .string()
    .trim()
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
    .refine((value) => {
      if (value.trim() === "") return true;
      return /^\d{11}$/.test(normalizePhoneNumber(value));
    }, "Enter a valid 11-digit Nigerian phone number")
    .optional()
    .or(z.literal(""))
})

export type SignInFields = z.infer<typeof signInSchema>;
export type SignUpFields = z.infer<typeof signUpSchema>;