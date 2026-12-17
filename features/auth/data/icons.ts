import { Eye, EyeOff, LockKeyhole, Mail, Phone, User, UserRound } from "lucide-react";
import { FieldPath, FieldValues } from "react-hook-form";
import type { IconType } from "react-icons/lib";

export type IconName = "firstName" | "lastName" | "username" | "phoneNumber" | "password" | "passwordOpen" | "passwordClose" | "email";

export const icons: Record<FieldPath<FieldValues>, IconType> = {
  firstName: User,
  lastName: User,
  username: UserRound,
  phoneNumber: Phone,
  password: LockKeyhole,
  passwordOpen: Eye,
  passwordClose: EyeOff,
  email: Mail,
}