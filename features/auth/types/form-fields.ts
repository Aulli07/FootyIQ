import { z } from "zod";

const usernameSchema = z
  .string()
  .min(3, "Username must be at least 3 characters")
  .max(20, "Username must be at most 20 characters")
  .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers and underscores allowed");

const emailSchema = z.email("Email must have an @ symbol");


export const signInSchema = z.object({
  identifier: z
    .string()
    .min(1, "Enter your valid username or email")
    .refine((val) => {
      usernameSchema.safeParse(val) ||
      emailSchema.safeParse(val),
      "Enter a valid username or email"
    }),
  password: z.string().min(8, "Invalid password")
});

export const signUpSchema = z.object({
  username: usernameSchema,
  email: emailSchema,
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phoneNo: z
    .string()
    .regex(/^\d{11}/, "Phone number must be exactly 11 digits")
    .optional()
})

export type SignInFields = z.infer<typeof signInSchema>;
export type SignUpFields = z.infer<typeof signUpSchema>;